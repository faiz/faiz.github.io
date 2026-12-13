// Sylva — Custom C++20 SAH-BVH Multi-Bounce Global Illumination Path Tracer & Lightmap/SH Probe Baker
// Reads baker/scene.bin and outputs:
//   1. <outDir>/terrain_gi.bin : 512x512 RGBA16F HDR multi-bounce indirect irradiance + skyVis
//                                + 512x512 RGBA8 bent-normal dominant bounce dir + soft sun transmittance
//   2. <outDir>/probes_sh.bin  : 36x14x36 L1 Spherical Harmonics HDR multi-bounce irradiance volume (float16)
//   3. baker/preview_gi.ppm    : 480x270 direct+GI path-traced verification render from Cathedral Grove

#include <algorithm>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <fstream>
#include <iostream>
#include <limits>
#include <string>
#include <thread>
#include <vector>

static constexpr float PI = 3.14159265358979323846f;
static constexpr float INV_PI = 1.0f / PI;

struct Vec3 {
    float x = 0, y = 0, z = 0;
    Vec3() = default;
    Vec3(float a, float b, float c) : x(a), y(b), z(c) {}
    Vec3 operator+(const Vec3& o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec3 operator-(const Vec3& o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec3 operator*(float s) const { return {x * s, y * s, z * s}; }
    Vec3 operator*(const Vec3& o) const { return {x * o.x, y * o.y, z * o.z}; }
    Vec3& operator+=(const Vec3& o) { x += o.x; y += o.y; z += o.z; return *this; }
    float operator[](int i) const { return i == 0 ? x : (i == 1 ? y : z); }
};

inline float dot(const Vec3& a, const Vec3& b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
inline Vec3 cross(const Vec3& a, const Vec3& b) {
    return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x};
}
inline float length(const Vec3& v) { return std::sqrt(dot(v, v)); }
inline Vec3 normalize(const Vec3& v) {
    float l = length(v);
    return l > 1e-8f ? v * (1.0f / l) : Vec3(0, 1, 0);
}
inline Vec3 vmin(const Vec3& a, const Vec3& b) { return {std::min(a.x, b.x), std::min(a.y, b.y), std::min(a.z, b.z)}; }
inline Vec3 vmax(const Vec3& a, const Vec3& b) { return {std::max(a.x, b.x), std::max(a.y, b.y), std::max(a.z, b.z)}; }
inline float clampf(float x, float lo, float hi) { return x < lo ? lo : (x > hi ? hi : x); }

// Fast IEEE-754 float32 -> float16 converter
static uint16_t floatToHalf(float f) {
    uint32_t x;
    std::memcpy(&x, &f, 4);
    uint32_t sign = (x >> 16) & 0x8000u;
    int32_t exp = int32_t((x >> 23) & 0xFFu) - 127 + 15;
    uint32_t mant = x & 0x7FFFFFu;
    if (exp <= 0) {
        if (exp < -10) return uint16_t(sign);
        mant |= 0x800000u;
        uint32_t shift = uint32_t(14 - exp);
        return uint16_t(sign | (mant >> shift));
    } else if (exp >= 31) {
        return uint16_t(sign | 0x7BFFu); // clamp to finite max half (65504)
    }
    return uint16_t(sign | (uint32_t(exp) << 10) | (mant >> 13));
}

// Fast PCG32 RNG
struct Rng {
    uint64_t state;
    explicit Rng(uint64_t seed) : state(seed * 6364136223846793005ULL + 1442695040888963407ULL) {}
    inline uint32_t nextU32() {
        uint64_t old = state;
        state = old * 6364136223846793005ULL + 1442695040888963407ULL;
        uint32_t xorshifted = uint32_t(((old >> 18u) ^ old) >> 27u);
        uint32_t rot = uint32_t(old >> 59u);
        return (xorshifted >> rot) | (xorshifted << ((-rot) & 31));
    }
    inline float nextFloat() { return (nextU32() >> 8) * (1.0f / 16777216.0f); }
};

struct RawTri {
    float v0[3], v1[3], v2[3];
    float albedo[3];
    float transmittance;
    uint32_t flags;
};
static_assert(sizeof(RawTri) == 56);

struct Tri {
    Vec3 v0, e1, e2, n;
    Vec3 albedo;
    float transmittance;
    uint32_t flags;
};

struct AABB {
    Vec3 bmin{1e30f, 1e30f, 1e30f};
    Vec3 bmax{-1e30f, -1e30f, -1e30f};
    inline void grow(const Vec3& p) { bmin = vmin(bmin, p); bmax = vmax(bmax, p); }
    inline void grow(const AABB& o) { bmin = vmin(bmin, o.bmin); bmax = vmax(bmax, o.bmax); }
    inline float area() const {
        Vec3 e = bmax - bmin;
        if (e.x < 0 || e.y < 0 || e.z < 0) return 0.0f;
        return 2.0f * (e.x * e.y + e.y * e.z + e.z * e.x);
    }
};

struct alignas(32) BVHNode {
    Vec3 bmin;
    uint32_t leftFirst;
    Vec3 bmax;
    uint32_t triCount;
};

struct Ray {
    Vec3 o, d, invD;
    Ray(const Vec3& orig, const Vec3& dir)
        : o(orig), d(dir),
          invD(1.0f / (std::abs(dir.x) > 1e-8f ? dir.x : 1e-8f),
               1.0f / (std::abs(dir.y) > 1e-8f ? dir.y : 1e-8f),
               1.0f / (std::abs(dir.z) > 1e-8f ? dir.z : 1e-8f)) {}
};

struct Hit {
    float t = 1e30f;
    int triIdx = -1;
};

class BVH {
public:
    std::vector<Tri> tris;
    std::vector<uint32_t> triIdx;
    std::vector<Vec3> centroids;
    std::vector<BVHNode> nodes;
    uint32_t nodesUsed = 0;

    void build(std::vector<Tri>&& inputTris) {
        tris = std::move(inputTris);
        uint32_t n = uint32_t(tris.size());
        triIdx.resize(n);
        centroids.resize(n);
        for (uint32_t i = 0; i < n; i++) {
            triIdx[i] = i;
            const Tri& tr = tris[i];
            Vec3 v1 = tr.v0 + tr.e1;
            Vec3 v2 = tr.v0 + tr.e2;
            centroids[i] = (tr.v0 + v1 + v2) * (1.0f / 3.0f);
        }
        nodes.resize(n * 2 + 2);
        nodesUsed = 1;
        BVHNode& root = nodes[0];
        root.leftFirst = 0;
        root.triCount = n;
        updateBounds(0);
        subdivide(0);
        nodes.resize(nodesUsed);
    }

    inline float intersectAABB(const Ray& r, const Vec3& bmin, const Vec3& bmax, float maxT) const {
        float tx1 = (bmin.x - r.o.x) * r.invD.x;
        float tx2 = (bmax.x - r.o.x) * r.invD.x;
        float tmin = std::min(tx1, tx2), tmax = std::max(tx1, tx2);
        float ty1 = (bmin.y - r.o.y) * r.invD.y;
        float ty2 = (bmax.y - r.o.y) * r.invD.y;
        tmin = std::max(tmin, std::min(ty1, ty2));
        tmax = std::min(tmax, std::max(ty1, ty2));
        float tz1 = (bmin.z - r.o.z) * r.invD.z;
        float tz2 = (bmax.z - r.o.z) * r.invD.z;
        tmin = std::max(tmin, std::min(tz1, tz2));
        tmax = std::min(tmax, std::max(tz1, tz2));
        if (tmax >= std::max(0.0f, tmin) && tmin < maxT) return std::max(0.0f, tmin);
        return 1e30f;
    }

    // Closest hit with stochastic foliage alpha gaps (realistic dappled canopy light!)
    Hit trace(const Ray& r, Rng& rng, float maxT = 1e20f) const {
        Hit hit;
        hit.t = maxT;
        uint32_t stack[64];
        int sp = 0;
        uint32_t cur = 0;
        if (intersectAABB(r, nodes[0].bmin, nodes[0].bmax, hit.t) >= hit.t) return hit;

        while (true) {
            const BVHNode& node = nodes[cur];
            if (node.triCount > 0) {
                for (uint32_t i = 0; i < node.triCount; i++) {
                    uint32_t idx = triIdx[node.leftFirst + i];
                    const Tri& tr = tris[idx];
                    Vec3 h = cross(r.d, tr.e2);
                    float a = dot(tr.e1, h);
                    if (std::abs(a) < 1e-7f) continue;
                    float f = 1.0f / a;
                    Vec3 s = r.o - tr.v0;
                    float u = f * dot(s, h);
                    if (u < 0.0f || u > 1.0f) continue;
                    Vec3 q = cross(s, tr.e1);
                    float v = f * dot(r.d, q);
                    if (v < 0.0f || u + v > 1.0f) continue;
                    float t = f * dot(tr.e2, q);
                    if (t > 1e-4f && t < hit.t) {
                        // Foliage cards have real botanical alpha gaps between leaves/needles!
                        if ((tr.flags & 1u) && tr.transmittance > 0.0f) {
                            if (rng.nextFloat() < tr.transmittance) continue;
                        }
                        hit.t = t;
                        hit.triIdx = int(idx);
                    }
                }
                if (sp == 0) break;
                cur = stack[--sp];
            } else {
                uint32_t c1 = node.leftFirst;
                uint32_t c2 = c1 + 1;
                float d1 = intersectAABB(r, nodes[c1].bmin, nodes[c1].bmax, hit.t);
                float d2 = intersectAABB(r, nodes[c2].bmin, nodes[c2].bmax, hit.t);
                if (d1 > d2) { std::swap(d1, d2); std::swap(c1, c2); }
                if (d1 >= hit.t) {
                    if (sp == 0) break;
                    cur = stack[--sp];
                } else {
                    cur = c1;
                    if (d2 < hit.t) stack[sp++] = c2;
                }
            }
        }
        return hit;
    }

    // Shadow / Sun visibility with soft translucent foliage filtering (returns RGB transmission!)
    Vec3 traceSunTransmittance(const Ray& r, Rng& rng, float maxT = 160.0f) const {
        Vec3 trans(1.0f, 1.0f, 1.0f);
        uint32_t stack[64];
        int sp = 0;
        uint32_t cur = 0;
        if (intersectAABB(r, nodes[0].bmin, nodes[0].bmax, maxT) >= maxT) return trans;

        while (true) {
            const BVHNode& node = nodes[cur];
            if (node.triCount > 0) {
                for (uint32_t i = 0; i < node.triCount; i++) {
                    uint32_t idx = triIdx[node.leftFirst + i];
                    const Tri& tr = tris[idx];
                    Vec3 h = cross(r.d, tr.e2);
                    float a = dot(tr.e1, h);
                    if (std::abs(a) < 1e-7f) continue;
                    float f = 1.0f / a;
                    Vec3 s = r.o - tr.v0;
                    float u = f * dot(s, h);
                    if (u < 0.0f || u > 1.0f) continue;
                    Vec3 q = cross(s, tr.e1);
                    float v = f * dot(r.d, q);
                    if (v < 0.0f || u + v > 1.0f) continue;
                    float t = f * dot(tr.e2, q);
                    if (t > 1e-3f && t < maxT) {
                        if (tr.flags & 1u) {
                            // Stochastic leaf gap vs chlorophyll translucent transmission!
                            if (rng.nextFloat() >= tr.transmittance) {
                                // Filtered emerald-gold sunlight passing through thin green leaves!
                                trans = trans * Vec3(0.32f, 0.56f, 0.18f);
                                if (trans.y < 0.03f) return Vec3(0, 0, 0);
                            }
                        } else {
                            return Vec3(0, 0, 0); // Solid trunk/rock/terrain blocks sun completely
                        }
                    }
                }
                if (sp == 0) break;
                cur = stack[--sp];
            } else {
                uint32_t c1 = node.leftFirst;
                uint32_t c2 = c1 + 1;
                float d1 = intersectAABB(r, nodes[c1].bmin, nodes[c1].bmax, maxT);
                float d2 = intersectAABB(r, nodes[c2].bmin, nodes[c2].bmax, maxT);
                if (d1 > d2) { std::swap(d1, d2); std::swap(c1, c2); }
                if (d1 >= maxT) {
                    if (sp == 0) break;
                    cur = stack[--sp];
                } else {
                    cur = c1;
                    if (d2 < maxT) stack[sp++] = c2;
                }
            }
        }
        return trans;
    }

private:
    void updateBounds(uint32_t nodeIdx) {
        BVHNode& node = nodes[nodeIdx];
        AABB box;
        for (uint32_t i = 0; i < node.triCount; i++) {
            const Tri& tr = tris[triIdx[node.leftFirst + i]];
            box.grow(tr.v0);
            box.grow(tr.v0 + tr.e1);
            box.grow(tr.v0 + tr.e2);
        }
        node.bmin = box.bmin;
        node.bmax = box.bmax;
    }

    void subdivide(uint32_t nodeIdx) {
        BVHNode& node = nodes[nodeIdx];
        if (node.triCount <= 4) return;

        // Centroid bounds for SAH binning
        AABB cbox;
        for (uint32_t i = 0; i < node.triCount; i++) cbox.grow(centroids[triIdx[node.leftFirst + i]]);

        int bestAxis = -1;
        float bestPos = 0.0f;
        float bestCost = 1e30f;
        static constexpr int BINS = 8;

        for (int axis = 0; axis < 3; axis++) {
            float bmin = cbox.bmin[axis], bmax = cbox.bmax[axis];
            if (bmax - bmin < 1e-5f) continue;
            struct Bin { AABB box; uint32_t count = 0; } bins[BINS];
            float scale = float(BINS) / (bmax - bmin);
            for (uint32_t i = 0; i < node.triCount; i++) {
                uint32_t ti = triIdx[node.leftFirst + i];
                int bi = std::min(BINS - 1, int((centroids[ti][axis] - bmin) * scale));
                bins[bi].count++;
                const Tri& tr = tris[ti];
                bins[bi].box.grow(tr.v0);
                bins[bi].box.grow(tr.v0 + tr.e1);
                bins[bi].box.grow(tr.v0 + tr.e2);
            }
            float leftArea[BINS - 1], rightArea[BINS - 1];
            uint32_t leftCount[BINS - 1], rightCount[BINS - 1];
            AABB lbox, rbox;
            uint32_t lsum = 0, rsum = 0;
            for (int i = 0; i < BINS - 1; i++) {
                lsum += bins[i].count;
                leftCount[i] = lsum;
                lbox.grow(bins[i].box);
                leftArea[i] = lbox.area();

                rsum += bins[BINS - 1 - i].count;
                rightCount[BINS - 2 - i] = rsum;
                rbox.grow(bins[BINS - 1 - i].box);
                rightArea[BINS - 2 - i] = rbox.area();
            }
            float step = (bmax - bmin) / float(BINS);
            for (int i = 0; i < BINS - 1; i++) {
                float cost = leftCount[i] * leftArea[i] + rightCount[i] * rightArea[i];
                if (cost < bestCost) {
                    bestCost = cost;
                    bestAxis = axis;
                    bestPos = bmin + step * (i + 1);
                }
            }
        }

        AABB parentBox{node.bmin, node.bmax};
        if (bestAxis < 0 || bestCost >= node.triCount * parentBox.area()) return;

        uint32_t i = node.leftFirst;
        uint32_t j = i + node.triCount - 1;
        while (i <= j) {
            if (centroids[triIdx[i]][bestAxis] < bestPos) i++;
            else std::swap(triIdx[i], triIdx[j--]);
        }
        uint32_t leftCnt = i - node.leftFirst;
        if (leftCnt == 0 || leftCnt == node.triCount) return;

        uint32_t leftChild = nodesUsed++;
        uint32_t rightChild = nodesUsed++;
        nodes[leftChild].leftFirst = node.leftFirst;
        nodes[leftChild].triCount = leftCnt;
        nodes[rightChild].leftFirst = i;
        nodes[rightChild].triCount = node.triCount - leftCnt;
        node.leftFirst = leftChild;
        node.triCount = 0;

        updateBounds(leftChild);
        updateBounds(rightChild);
        subdivide(leftChild);
        subdivide(rightChild);
    }
};

// Physical Golden-Hour Sky Dome Radiance (Rayleigh zenith azure + warm Mie golden horizon)
static Vec3 evalSky(const Vec3& dir, const Vec3& sunDir) {
    float up = clampf(dir.y, 0.0f, 1.0f);
    float horizon = std::pow(1.0f - up, 3.0f);
    Vec3 zenith(0.28f, 0.56f, 1.05f);
    Vec3 horiz(1.55f, 1.04f, 0.56f);
    Vec3 sky = zenith * (1.0f - horizon) + horiz * horizon;
    float sunCos = std::max(0.0f, dot(dir, sunDir));
    float mie = std::pow(sunCos, 6.0f) * 1.45f + std::pow(sunCos, 38.0f) * 3.0f;
    sky += Vec3(1.0f, 0.68f, 0.30f) * mie;
    return sky * 1.25f;
}

static const Vec3 SUN_RADIANCE(21.0f, 13.8f, 5.9f);

static inline void buildONB(const Vec3& n, Vec3& t, Vec3& b) {
    Vec3 up = std::abs(n.y) < 0.9f ? Vec3(0, 1, 0) : Vec3(1, 0, 0);
    t = normalize(cross(up, n));
    b = cross(n, t);
}

static inline Vec3 sampleCosineHemisphere(const Vec3& n, float u1, float u2) {
    float r = std::sqrt(u1);
    float phi = 2.0f * PI * u2;
    Vec3 t, b;
    buildONB(n, t, b);
    return normalize(t * (r * std::cos(phi)) + b * (r * std::sin(phi)) + n * std::sqrt(std::max(0.0f, 1.0f - u1)));
}

static inline Vec3 sampleUniformSphere(float u1, float u2) {
    float z = 1.0f - 2.0f * u1;
    float r = std::sqrt(std::max(0.0f, 1.0f - z * z));
    float phi = 2.0f * PI * u2;
    return {r * std::cos(phi), z, r * std::sin(phi)};
}

// Multi-bounce Monte Carlo radiance trace along ray `r` (bounces 1..4)
static Vec3 traceRadiance(const BVH& bvh, const Ray& startRay, const Vec3& sunDir, Rng& rng, int maxBounces = 4) {
    Vec3 radiance(0, 0, 0);
    Vec3 throughput(1, 1, 1);
    Ray ray = startRay;

    for (int bounce = 0; bounce < maxBounces; bounce++) {
        Hit hit = bvh.trace(ray, rng, 140.0f);
        if (hit.triIdx < 0) {
            radiance += throughput * evalSky(ray.d, sunDir);
            break;
        }

        const Tri& tr = bvh.tris[hit.triIdx];
        Vec3 p = ray.o + ray.d * hit.t;
        Vec3 n = dot(tr.n, ray.d) < 0.0f ? tr.n : tr.n * -1.0f;
        bool isFoliage = (tr.flags & 1u) != 0;

        Vec3 jitterSun = normalize(sunDir + Vec3(rng.nextFloat() - 0.5f, rng.nextFloat() - 0.5f, rng.nextFloat() - 0.5f) * 0.025f);
        float ndl = dot(n, jitterSun);
        if (ndl > 0.0f) {
            Vec3 vis = bvh.traceSunTransmittance(Ray(p + n * 0.022f, jitterSun), rng);
            if (vis.x + vis.y + vis.z > 0.001f) {
                radiance += throughput * tr.albedo * INV_PI * SUN_RADIANCE * vis * ndl;
            }
        } else if (isFoliage) {
            float backNdl = -ndl;
            Vec3 vis = bvh.traceSunTransmittance(Ray(p - n * 0.022f, jitterSun), rng);
            if (vis.x + vis.y + vis.z > 0.001f) {
                Vec3 transCol = tr.albedo * Vec3(1.22f, 1.62f, 0.68f);
                radiance += throughput * transCol * INV_PI * SUN_RADIANCE * vis * (backNdl * 0.68f);
            }
        }

        if (bounce == maxBounces - 1) break;

        Vec3 nextDir;
        Vec3 nextOrigin;
        if (isFoliage && rng.nextFloat() < 0.42f) {
            nextDir = sampleCosineHemisphere(n * -1.0f, rng.nextFloat(), rng.nextFloat());
            nextOrigin = p - n * 0.022f;
            throughput = throughput * (tr.albedo * Vec3(1.25f, 1.58f, 0.72f));
        } else {
            nextDir = sampleCosineHemisphere(n, rng.nextFloat(), rng.nextFloat());
            nextOrigin = p + n * 0.022f;
            throughput = throughput * (tr.albedo * 1.32f);
        }

        if (bounce >= 1) {
            float pSurvive = clampf(std::max({throughput.x, throughput.y, throughput.z}), 0.14f, 0.94f);
            if (rng.nextFloat() > pSurvive) break;
            throughput = throughput * (1.0f / pSurvive);
        }

        ray = Ray(nextOrigin, nextDir);
    }

    radiance.x = std::min(radiance.x, 16.0f);
    radiance.y = std::min(radiance.y, 16.0f);
    radiance.z = std::min(radiance.z, 16.0f);
    return radiance;
}

struct TerrainSample {
    float px, py, pz, nx, ny, nz;
};

int main(int argc, char** argv) {
    if (argc < 3) {
        std::cerr << "Usage: gi_baker <scene.bin> <outDir>\n";
        return 1;
    }
    std::string scenePath = argv[1];
    std::string outDir = argv[2];
    auto tStart = std::chrono::steady_clock::now();

    std::ifstream in(scenePath, std::ios::binary);
    if (!in) {
        std::cerr << "Failed to open " << scenePath << "\n";
        return 1;
    }

    uint32_t magic = 0, numTris = 0, lmRes = 0, reserved[4];
    float worldSize = 96.0f, waterY = -0.35f;
    Vec3 sunDir;
    in.read(reinterpret_cast<char*>(&magic), 4);
    in.read(reinterpret_cast<char*>(&numTris), 4);
    in.read(reinterpret_cast<char*>(&worldSize), 4);
    in.read(reinterpret_cast<char*>(&sunDir.x), 4);
    in.read(reinterpret_cast<char*>(&sunDir.y), 4);
    in.read(reinterpret_cast<char*>(&sunDir.z), 4);
    in.read(reinterpret_cast<char*>(&waterY), 4);
    in.read(reinterpret_cast<char*>(&lmRes), 4);
    in.read(reinterpret_cast<char*>(reserved), 16);

    if (magic != 0x53594C56u) {
        std::cerr << "Invalid scene.bin magic\n";
        return 1;
    }
    sunDir = normalize(sunDir);

    std::vector<RawTri> rawTris(numTris);
    in.read(reinterpret_cast<char*>(rawTris.data()), std::streamsize(numTris) * sizeof(RawTri));

    std::vector<TerrainSample> lmGrid(lmRes * lmRes);
    in.read(reinterpret_cast<char*>(lmGrid.data()), std::streamsize(lmRes) * lmRes * sizeof(TerrainSample));
    in.close();

    std::vector<Tri> tris;
    tris.reserve(numTris);
    for (uint32_t i = 0; i < numTris; i++) {
        const RawTri& rt = rawTris[i];
        Tri tr;
        tr.v0 = {rt.v0[0], rt.v0[1], rt.v0[2]};
        Vec3 v1 = {rt.v1[0], rt.v1[1], rt.v1[2]};
        Vec3 v2 = {rt.v2[0], rt.v2[1], rt.v2[2]};
        tr.e1 = v1 - tr.v0;
        tr.e2 = v2 - tr.v0;
        tr.n = normalize(cross(tr.e1, tr.e2));
        tr.albedo = {rt.albedo[0], rt.albedo[1], rt.albedo[2]};
        tr.transmittance = rt.transmittance;
        tr.flags = rt.flags;
        tris.push_back(tr);
    }

    BVH bvh;
    bvh.build(std::move(tris));
    auto tBVH = std::chrono::steady_clock::now();
    std::cout << "[C++ GI Baker] Built SAH-BVH (" << bvh.tris.size() << " tris, " << bvh.nodes.size()
              << " nodes) in " << std::chrono::duration<double>(tBVH - tStart).count() << "s\n";

    unsigned numThreads = std::max(1u, std::thread::hardware_concurrency());
    std::cout << "[C++ GI Baker] Using " << numThreads << " threads\n";

    // =========================================================================
    // PASS 1: 512x512 Terrain Multi-Bounce HDR Indirect Lightmap + Bent Normals
    // =========================================================================
    const int W = int(lmRes), H = int(lmRes);
    const int TERRAIN_SPP = 40;
    std::vector<Vec3> irrRaw(W * H);
    std::vector<float> skyVisRaw(W * H);
    std::vector<Vec3> bentDirRaw(W * H);
    std::vector<float> sunHintRaw(W * H);

    {
        std::atomic<int> nextRow{0};
        auto worker = [&]() {
            while (true) {
                int y = nextRow.fetch_add(1);
                if (y >= H) break;
                for (int x = 0; x < W; x++) {
                    int idx = y * W + x;
                    const TerrainSample& s = lmGrid[idx];
                    Vec3 pos(s.px, s.py, s.pz);
                    Vec3 norm = normalize(Vec3(s.nx, s.ny, s.nz));
                    // 14cm normal clearance eliminates self-intersection against 144x144 terrain triangles!
                    Vec3 orig = pos + norm * 0.14f;
                    Rng rng(uint64_t(idx) * 1973ULL + 9277ULL);

                    Vec3 irrSum(0, 0, 0);
                    Vec3 bentSum(0, 0, 0);
                    float skyHits = 0.0f;

                    for (int k = 0; k < TERRAIN_SPP; k++) {
                        // Stratified cosine-weighted hemisphere sampling (4x10 strata)
                        int sx = k % 8, sy = k / 8;
                        float u1 = (sx + rng.nextFloat()) / 8.0f;
                        float u2 = (sy + rng.nextFloat()) / 5.0f;
                        Vec3 dir = sampleCosineHemisphere(norm, u1, u2);
                        // Check direct sky vs multi-bounce indirect
                        Hit h0 = bvh.trace(Ray(orig, dir), rng, 140.0f);
                        Vec3 L;
                        if (h0.triIdx < 0) {
                            L = evalSky(dir, sunDir);
                            skyHits += 1.0f;
                            bentSum += dir * (0.35f + 0.65f * (L.x + L.y + L.z));
                        } else {
                            // Full multi-bounce indirect trace!
                            L = traceRadiance(bvh, Ray(orig, dir), sunDir, rng, 4);
                            float lum = L.x * 0.299f + L.y * 0.587f + L.z * 0.114f;
                            bentSum += dir * (0.15f + lum * 1.4f);
                        }
                        // Cosine-weighted PDF = cos(theta)/PI -> irradiance/PI = average(L)
                        irrSum += L;
                    }

                    // Soft baked sun transmittance hint (8 jittered shadow rays for distant/blended dapple)
                    float sunVis = 0.0f;
                    for (int k = 0; k < 8; k++) {
                        Vec3 jd = normalize(sunDir + Vec3(rng.nextFloat() - 0.5f, rng.nextFloat() - 0.5f, rng.nextFloat() - 0.5f) * 0.045f);
                        Vec3 vt = bvh.traceSunTransmittance(Ray(orig, jd), rng);
                        sunVis += (vt.x * 0.3f + vt.y * 0.55f + vt.z * 0.15f);
                    }

                    irrRaw[idx] = irrSum * (1.0f / float(TERRAIN_SPP));
                    skyVisRaw[idx] = skyHits / float(TERRAIN_SPP);
                    bentDirRaw[idx] = length(bentSum) > 1e-5f ? normalize(bentSum) : norm;
                    sunHintRaw[idx] = sunVis / 8.0f;
                }
            }
        };

        std::vector<std::thread> pool;
        for (unsigned t = 0; t < numThreads; t++) pool.emplace_back(worker);
        for (auto& th : pool) th.join();
    }

    // 2-pass edge-preserving bilateral spatial denoiser on terrain HDR lightmap (rock-solid clean!)
    std::vector<Vec3> irrDenoised = irrRaw;
    std::vector<float> skyDenoised = skyVisRaw;
    std::vector<Vec3> bentDenoised = bentDirRaw;
    for (int pass = 0; pass < 2; pass++) {
        int rad = pass == 0 ? 2 : 1;
        const auto& srcI = (pass == 0) ? irrRaw : irrDenoised;
        const auto& srcS = (pass == 0) ? skyVisRaw : skyDenoised;
        const auto& srcB = (pass == 0) ? bentDirRaw : bentDenoised;
        std::vector<Vec3> dstI(W * H);
        std::vector<float> dstS(W * H);
        std::vector<Vec3> dstB(W * H);
        for (int y = 0; y < H; y++) {
            for (int x = 0; x < W; x++) {
                int c = y * W + x;
                const TerrainSample& sc = lmGrid[c];
                Vec3 nc(sc.nx, sc.ny, sc.nz);
                Vec3 sumI(0, 0, 0), sumB(0, 0, 0);
                float sumS = 0, wSum = 0;
                for (int dy = -rad; dy <= rad; dy++) {
                    int ny = std::clamp(y + dy, 0, H - 1);
                    for (int dx = -rad; dx <= rad; dx++) {
                        int nx = std::clamp(x + dx, 0, W - 1);
                        int ni = ny * W + nx;
                        const TerrainSample& sn = lmGrid[ni];
                        float dh = std::abs(sn.py - sc.py);
                        float dn = std::max(0.0f, dot(nc, Vec3(sn.nx, sn.ny, sn.nz)));
                        float w = std::exp(-(dx * dx + dy * dy) / (2.0f * rad * rad + 0.5f)) *
                                  std::exp(-dh * 2.2f) * std::pow(dn, 4.0f);
                        sumI += srcI[ni] * w;
                        sumS += srcS[ni] * w;
                        sumB += srcB[ni] * w;
                        wSum += w;
                    }
                }
                float invW = 1.0f / std::max(wSum, 1e-5f);
                dstI[c] = sumI * invW;
                dstS[c] = sumS * invW;
                dstB[c] = length(sumB) > 1e-5f ? normalize(sumB) : nc;
            }
        }
        irrDenoised = std::move(dstI);
        skyDenoised = std::move(dstS);
        bentDenoised = std::move(dstB);
    }

    // Write media/baked/terrain_gi.bin
    {
        std::ofstream out(outDir + "/terrain_gi.bin", std::ios::binary);
        uint32_t hdr[4] = {0x31494754u /*TGI1*/, uint32_t(W), uint32_t(H), 1u};
        out.write(reinterpret_cast<char*>(hdr), 16);

        std::vector<uint16_t> halfBuf(W * H * 4);
        std::vector<uint8_t> bentBuf(W * H * 4);
        for (int i = 0; i < W * H; i++) {
            halfBuf[i * 4 + 0] = floatToHalf(irrDenoised[i].x);
            halfBuf[i * 4 + 1] = floatToHalf(irrDenoised[i].y);
            halfBuf[i * 4 + 2] = floatToHalf(irrDenoised[i].z);
            halfBuf[i * 4 + 3] = floatToHalf(skyDenoised[i]);

            const Vec3& b = bentDenoised[i];
            bentBuf[i * 4 + 0] = uint8_t(clampf((b.x * 0.5f + 0.5f) * 255.0f, 0.0f, 255.0f));
            bentBuf[i * 4 + 1] = uint8_t(clampf((b.y * 0.5f + 0.5f) * 255.0f, 0.0f, 255.0f));
            bentBuf[i * 4 + 2] = uint8_t(clampf((b.z * 0.5f + 0.5f) * 255.0f, 0.0f, 255.0f));
            bentBuf[i * 4 + 3] = uint8_t(clampf(sunHintRaw[i] * 255.0f, 0.0f, 255.0f));
        }
        out.write(reinterpret_cast<char*>(halfBuf.data()), std::streamsize(halfBuf.size()) * 2);
        out.write(reinterpret_cast<char*>(bentBuf.data()), std::streamsize(bentBuf.size()));
    }

    auto tPass1 = std::chrono::steady_clock::now();
    std::cout << "[C++ GI Baker] Baked " << W << "x" << H << " terrain HDR lightmap + bent normals in "
              << std::chrono::duration<double>(tPass1 - tBVH).count() << "s\n";

    // =========================================================================
    // PASS 2: 36x14x36 3D L1 Spherical Harmonics Multi-Bounce GI Probe Volume
    // =========================================================================
    const int PX = 36, PY = 14, PZ = 36;
    const Vec3 pMin(-41.0f, -1.2f, -41.0f);
    const Vec3 pMax(41.0f, 22.8f, 41.0f);
    const int PROBE_SPP = 80;

    struct SHProbe {
        Vec3 c0, cx, cy, cz; // Pre-convolved L0 + L1 irradiance SH (evaluate: c0 + cx*nx + cy*ny + cz*nz)
    };
    std::vector<SHProbe> probes(PX * PY * PZ);

    auto lookupGroundY = [&](float wx, float wz) {
        int ix = std::clamp(int(((wx / worldSize) + 0.5f) * W), 0, W - 1);
        int iz = std::clamp(int(((wz / worldSize) + 0.5f) * H), 0, H - 1);
        return lmGrid[iz * W + ix].py;
    };

    {
        std::atomic<int> nextSlice{0};
        auto worker = [&]() {
            while (true) {
                int iz = nextSlice.fetch_add(1);
                if (iz >= PZ) break;
                float wz = pMin.z + (pMax.z - pMin.z) * (float(iz) / float(PZ - 1));
                for (int iy = 0; iy < PY; iy++) {
                    float wy0 = pMin.y + (pMax.y - pMin.y) * (float(iy) / float(PY - 1));
                    for (int ix = 0; ix < PX; ix++) {
                        float wx = pMin.x + (pMax.x - pMin.x) * (float(ix) / float(PX - 1));
                        int pIdx = (iz * PY + iy) * PX + ix;

                        // Keep probes strictly above terrain surface so floor/rocks never sample dark subterranean void!
                        float gY = lookupGroundY(wx, wz);
                        float wy = std::max(wy0, gY + 0.42f);
                        Vec3 pos(wx, wy, wz);

                        Rng rng(uint64_t(pIdx) * 7919ULL + 104729ULL);
                        Vec3 c0(0, 0, 0), cx(0, 0, 0), cy(0, 0, 0), cz(0, 0, 0);

                        for (int k = 0; k < PROBE_SPP; k++) {
                            // Stratified spherical Fibonacci-like jitter
                            float u1 = (float(k) + rng.nextFloat()) / float(PROBE_SPP);
                            float u2 = std::fmod(float(k) * 0.61803398875f + rng.nextFloat() * 0.08f, 1.0f);
                            Vec3 dir = sampleUniformSphere(u1, u2);
                            Vec3 L = traceRadiance(bvh, Ray(pos, dir), sunDir, rng, 4);

                            // Pre-convolved Lambertian irradiance / PI projection:
                            // E(n)/PI = integral(L(w) * max(0, n.w) dw) / PI
                            // L0 weight = 1/4PI * 4PI = 1.0, L1 weight = (2/3) * 3 = 2.0 (with 0.80 Hanning window -> 1.60)
                            c0 += L;
                            cx += L * dir.x;
                            cy += L * dir.y;
                            cz += L * dir.z;
                        }

                        float invN = 1.0f / float(PROBE_SPP);
                        probes[pIdx].c0 = c0 * invN;
                        probes[pIdx].cx = cx * (invN * 1.45f);
                        probes[pIdx].cy = cy * (invN * 1.45f);
                        probes[pIdx].cz = cz * (invN * 1.45f);
                    }
                }
            }
        };

        std::vector<std::thread> pool;
        for (unsigned t = 0; t < numThreads; t++) pool.emplace_back(worker);
        for (auto& th : pool) th.join();
    }

    // Light 3D spatial smoothing on probes (0.65 center + 0.35 6-neighbors) for artifact-free interpolation
    std::vector<SHProbe> smoothProbes = probes;
    for (int iz = 0; iz < PZ; iz++) {
        for (int iy = 0; iy < PY; iy++) {
            for (int ix = 0; ix < PX; ix++) {
                auto at = [&](int x, int y, int z) -> const SHProbe& {
                    return probes[(std::clamp(z, 0, PZ - 1) * PY + std::clamp(y, 0, PY - 1)) * PX + std::clamp(x, 0, PX - 1)];
                };
                const SHProbe& p = at(ix, iy, iz);
                Vec3 n0 = at(ix - 1, iy, iz).c0 + at(ix + 1, iy, iz).c0 +
                          at(ix, iy - 1, iz).c0 + at(ix, iy + 1, iz).c0 +
                          at(ix, iy, iz - 1).c0 + at(ix, iy, iz + 1).c0;
                Vec3 nx = at(ix - 1, iy, iz).cx + at(ix + 1, iy, iz).cx +
                          at(ix, iy - 1, iz).cx + at(ix, iy + 1, iz).cx +
                          at(ix, iy, iz - 1).cx + at(ix, iy, iz + 1).cx;
                Vec3 ny = at(ix - 1, iy, iz).cy + at(ix + 1, iy, iz).cy +
                          at(ix, iy - 1, iz).cy + at(ix, iy + 1, iz).cy +
                          at(ix, iy, iz - 1).cy + at(ix, iy, iz + 1).cy;
                Vec3 nz = at(ix - 1, iy, iz).cz + at(ix + 1, iy, iz).cz +
                          at(ix, iy - 1, iz).cz + at(ix, iy + 1, iz).cz +
                          at(ix, iy, iz - 1).cz + at(ix, iy, iz + 1).cz;
                int idx = (iz * PY + iy) * PX + ix;
                smoothProbes[idx].c0 = p.c0 * 0.64f + n0 * (0.36f / 6.0f);
                smoothProbes[idx].cx = p.cx * 0.64f + nx * (0.36f / 6.0f);
                smoothProbes[idx].cy = p.cy * 0.64f + ny * (0.36f / 6.0f);
                smoothProbes[idx].cz = p.cz * 0.64f + nz * (0.36f / 6.0f);
            }
        }
    }

    // Write media/baked/probes_sh.bin
    {
        std::ofstream out(outDir + "/probes_sh.bin", std::ios::binary);
        uint32_t hdr[4] = {0x31504853u /*SHP1*/, uint32_t(PX), uint32_t(PY), uint32_t(PZ)};
        float bounds[6] = {pMin.x, pMin.y, pMin.z, pMax.x, pMax.y, pMax.z};
        out.write(reinterpret_cast<char*>(hdr), 16);
        out.write(reinterpret_cast<char*>(bounds), 24);

        // Store 4 separate RGBA16F 3D texture blocks so WebGL2 can upload directly to 4 sampler3Ds!
        // Block 0: (c0.r, c0.g, c0.b, 1.0)
        // Block 1: (cx.r, cx.g, cx.b, 0.0)
        // Block 2: (cy.r, cy.g, cy.b, 0.0)
        // Block 3: (cz.r, cz.g, cz.b, 0.0)
        // Even leaner: store 12 float16s per probe [c0.rgb, cx.rgb, cy.rgb, cz.rgb] and unpack in JS in 1ms!
        std::vector<uint16_t> buf(smoothProbes.size() * 12);
        for (size_t i = 0; i < smoothProbes.size(); i++) {
            const SHProbe& sp = smoothProbes[i];
            buf[i * 12 + 0] = floatToHalf(sp.c0.x);
            buf[i * 12 + 1] = floatToHalf(sp.c0.y);
            buf[i * 12 + 2] = floatToHalf(sp.c0.z);
            buf[i * 12 + 3] = floatToHalf(sp.cx.x);
            buf[i * 12 + 4] = floatToHalf(sp.cx.y);
            buf[i * 12 + 5] = floatToHalf(sp.cx.z);
            buf[i * 12 + 6] = floatToHalf(sp.cy.x);
            buf[i * 12 + 7] = floatToHalf(sp.cy.y);
            buf[i * 12 + 8] = floatToHalf(sp.cy.z);
            buf[i * 12 + 9] = floatToHalf(sp.cz.x);
            buf[i * 12 + 10] = floatToHalf(sp.cz.y);
            buf[i * 12 + 11] = floatToHalf(sp.cz.z);
        }
        out.write(reinterpret_cast<char*>(buf.data()), std::streamsize(buf.size()) * 2);
    }

    auto tPass2 = std::chrono::steady_clock::now();
    std::cout << "[C++ GI Baker] Baked " << PX << "x" << PY << "x" << PZ << " (" << probes.size()
              << ") 3D L1 SH probes in " << std::chrono::duration<double>(tPass2 - tPass1).count() << "s\n";

    // =========================================================================
    // PASS 3: Quick Path-Traced Verification Render from Cathedral Grove
    // =========================================================================
    {
        const int RW = 480, RH = 270, SPP = 16;
        Vec3 camPos(5.4f, lookupGroundY(5.4f, 15.6f) + 1.65f, 15.6f);
        Vec3 lookAt(-2.5f, 1.4f, 1.5f);
        Vec3 fwd = normalize(lookAt - camPos);
        Vec3 right = normalize(cross(fwd, Vec3(0, 1, 0)));
        Vec3 up = cross(right, fwd);
        float fovScale = std::tan(58.0f * 0.5f * PI / 180.0f);
        float aspect = float(RW) / float(RH);

        std::vector<uint8_t> img(RW * RH * 3);
        std::atomic<int> nextY{0};
        auto worker = [&]() {
            while (true) {
                int y = nextY.fetch_add(1);
                if (y >= RH) break;
                for (int x = 0; x < RW; x++) {
                    Rng rng(uint64_t(y * RW + x) * 3571ULL + 17ULL);
                    Vec3 col(0, 0, 0);
                    for (int s = 0; s < SPP; s++) {
                        float u = ((x + rng.nextFloat()) / RW * 2.0f - 1.0f) * aspect * fovScale;
                        float v = (1.0f - (y + rng.nextFloat()) / RH * 2.0f) * fovScale;
                        Vec3 dir = normalize(fwd + right * u + up * v);
                        col += traceRadiance(bvh, Ray(camPos, dir), sunDir, rng, 4);
                    }
                    col = col * (1.25f / float(SPP));
                    // ACES filmic preview tonemap
                    auto aces = [](float x) {
                        return clampf((x * (2.51f * x + 0.03f)) / (x * (2.43f * x + 0.59f) + 0.14f), 0.0f, 1.0f);
                    };
                    int idx = (y * RW + x) * 3;
                    img[idx + 0] = uint8_t(std::pow(aces(col.x), 1.0f / 2.2f) * 255.0f);
                    img[idx + 1] = uint8_t(std::pow(aces(col.y), 1.0f / 2.2f) * 255.0f);
                    img[idx + 2] = uint8_t(std::pow(aces(col.z), 1.0f / 2.2f) * 255.0f);
                }
            }
        };
        std::vector<std::thread> pool;
        for (unsigned t = 0; t < numThreads; t++) pool.emplace_back(worker);
        for (auto& th : pool) th.join();

        std::ofstream ppm("baker/preview_gi.ppm", std::ios::binary);
        ppm << "P6\n" << RW << " " << RH << "\n255\n";
        ppm.write(reinterpret_cast<char*>(img.data()), std::streamsize(img.size()));
    }

    auto tEnd = std::chrono::steady_clock::now();
    std::cout << "[C++ GI Baker] Done! Total time: "
              << std::chrono::duration<double>(tEnd - tStart).count() << "s\n";
    return 0;
}
