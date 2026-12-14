// Loads binary C++ path-traced HDR terrain GI lightmap + bent normals
// and 36x14x36 3D L1 Spherical Harmonics irradiance probe volume into WebGL2 textures.

import * as THREE from 'three';

export async function loadBakedGI(onProgress = () => {}, basePath = './media/baked') {
  onProgress('Loading C++ path-traced lightmaps', 0.15);

  const [terrainRes, probesRes] = await Promise.all([
    fetch(`${basePath}/terrain_gi.bin`),
    fetch(`${basePath}/probes_sh.bin`),
  ]);
  if (!terrainRes.ok) throw new Error(`Failed to fetch ${basePath}/terrain_gi.bin (${terrainRes.status})`);
  if (!probesRes.ok) throw new Error(`Failed to fetch ${basePath}/probes_sh.bin (${probesRes.status})`);

  const [terrainBuf, probesBuf] = await Promise.all([
    terrainRes.arrayBuffer(),
    probesRes.arrayBuffer(),
  ]);

  onProgress('Uploading HDR irradiance volumes', 0.35);

  // 1. Parse terrain_gi.bin
  const tView = new DataView(terrainBuf);
  const tMagic = tView.getUint32(0, true);
  if (tMagic !== 0x31494754) throw new Error('Invalid terrain_gi.bin magic');
  const tw = tView.getUint32(4, true);
  const th = tView.getUint32(8, true);

  const halfCount = tw * th * 4;
  const halfData = new Uint16Array(terrainBuf, 16, halfCount);
  const bentData = new Uint8Array(terrainBuf, 16 + halfCount * 2, tw * th * 4);

  const terrainGITex = new THREE.DataTexture(
    halfData,
    tw,
    th,
    THREE.RGBAFormat,
    THREE.HalfFloatType
  );
  terrainGITex.magFilter = THREE.LinearFilter;
  terrainGITex.minFilter = THREE.LinearFilter;
  terrainGITex.wrapS = THREE.ClampToEdgeWrapping;
  terrainGITex.wrapT = THREE.ClampToEdgeWrapping;
  terrainGITex.generateMipmaps = false;
  terrainGITex.flipY = false;
  terrainGITex.needsUpdate = true;

  const terrainBentTex = new THREE.DataTexture(
    bentData,
    tw,
    th,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  terrainBentTex.magFilter = THREE.LinearFilter;
  terrainBentTex.minFilter = THREE.LinearFilter;
  terrainBentTex.wrapS = THREE.ClampToEdgeWrapping;
  terrainBentTex.wrapT = THREE.ClampToEdgeWrapping;
  terrainBentTex.generateMipmaps = false;
  terrainBentTex.flipY = false;
  terrainBentTex.needsUpdate = true;

  // 2. Parse probes_sh.bin (L1 SH volume: 12 float16 per probe -> 4 RGBA16F Data3DTextures)
  const pView = new DataView(probesBuf);
  const pMagic = pView.getUint32(0, true);
  if (pMagic !== 0x31504853) throw new Error('Invalid probes_sh.bin magic');
  const nx = pView.getUint32(4, true);
  const ny = pView.getUint32(8, true);
  const nz = pView.getUint32(12, true);
  const probeMin = new THREE.Vector3(
    pView.getFloat32(16, true),
    pView.getFloat32(20, true),
    pView.getFloat32(24, true)
  );
  const probeMax = new THREE.Vector3(
    pView.getFloat32(28, true),
    pView.getFloat32(32, true),
    pView.getFloat32(36, true)
  );

  const totalProbes = nx * ny * nz;
  const packed = new Uint16Array(probesBuf, 40, totalProbes * 12);

  const sh0Data = new Uint16Array(totalProbes * 4);
  const shXData = new Uint16Array(totalProbes * 4);
  const shYData = new Uint16Array(totalProbes * 4);
  const shZData = new Uint16Array(totalProbes * 4);
  const HALF_ONE = 0x3c00;

  for (let i = 0; i < totalProbes; i++) {
    const s = i * 12;
    const d = i * 4;
    sh0Data[d] = packed[s]; sh0Data[d + 1] = packed[s + 1]; sh0Data[d + 2] = packed[s + 2]; sh0Data[d + 3] = HALF_ONE;
    shXData[d] = packed[s + 3]; shXData[d + 1] = packed[s + 4]; shXData[d + 2] = packed[s + 5]; shXData[d + 3] = 0;
    shYData[d] = packed[s + 6]; shYData[d + 1] = packed[s + 7]; shYData[d + 2] = packed[s + 8]; shYData[d + 3] = 0;
    shZData[d] = packed[s + 9]; shZData[d + 1] = packed[s + 10]; shZData[d + 2] = packed[s + 11]; shZData[d + 3] = 0;
  }

  function make3D(data) {
    const tex = new THREE.Data3DTexture(data, nx, ny, nz);
    tex.format = THREE.RGBAFormat;
    tex.type = THREE.HalfFloatType;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearFilter;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.wrapR = THREE.ClampToEdgeWrapping;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }

  const probeSH0 = make3D(sh0Data);
  const probeSHX = make3D(shXData);
  const probeSHY = make3D(shYData);
  const probeSHZ = make3D(shZData);

  return {
    terrainGITex,
    terrainBentTex,
    probeSH0,
    probeSHX,
    probeSHY,
    probeSHZ,
    probeMin,
    probeMax,
    dispose() {
      terrainGITex.dispose();
      terrainBentTex.dispose();
      probeSH0.dispose();
      probeSHX.dispose();
      probeSHY.dispose();
      probeSHZ.dispose();
    },
  };
}
