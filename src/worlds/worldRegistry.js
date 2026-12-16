// Multi-World Real-Time C++ Global Illumination Anthology Registry
import { PISCINE_VISTAS } from './piscineLayout.js';
import { VISTAS as SYLVA_VISTAS } from '../world/terrainMath.js';
import { MALL_VISTAS } from './mallLayout.js';
import { CLUB_VISTAS } from './clubLayout.js';
import { LONDON_VISTAS } from './londonLayout.js';
import { loadBakedGI } from '../engine/bakedLoader.js';
import { createForestScene } from '../engine/forestScene.js';
import { createArchScene } from '../engine/archScene.js';

export const WORLDS = [
  {
    id: 'piscine',
    shortName: 'Piscine',
    tag: '1930s Bathhouse',
    title: 'Piscine des Ormes',
    kicker: 'Afterlight · 1930s Municipal Pool · C++ 1024² UV2 GI',
    subtitle:
      'Explore an abandoned 1930s French bathhouse bathed in late-afternoon sun. Piercing beams stream through arched industrial windows and collapsed roof trusses across obsidian rainwater, louvered gallery cabins, a Dolphin mural, and a hidden squatter room.',
    accent: '#f4be6a',
    accentGlow: 'rgba(244, 190, 106, 0.34)',
    bakedPath: './media/baked/piscine',
    techNote:
      '4-bounce C++ SAH-BVH path-traced 1024² UV2 HDR lightmap + ray-traced crevice AO + 3D L1 SH probes · contact-hardening PCF + screen-space contact shadows · obsidian planar rainwater mirror · volumetric god-rays.',
    vistas: PISCINE_VISTAS,
    async load(renderer, onProgress) {
      const bakedGI = await loadBakedGI(onProgress, this.bakedPath);
      return createArchScene('piscine', renderer, bakedGI, onProgress);
    },
  },
  {
    id: 'sylva',
    shortName: 'Sylva',
    tag: 'Primeval Forest',
    title: 'Sylva',
    kicker: 'Golden Hour · C++ Multi-Bounce GI · HDR',
    subtitle:
      'Walk through a pristine old-growth forest at golden hour. Sunlight filters through centuries of fir, beech, and birch canopy onto velvet moss, sword ferns, woodland fungi, and a crystal stream.',
    accent: '#f2c06b',
    accentGlow: 'rgba(242, 192, 107, 0.30)',
    bakedPath: './media/baked',
    techNote:
      '4-bounce C++ SAH-BVH path-traced HDR lightmap (512²) + 18,144 3D L1 SH irradiance probes · real-time planar creek reflections · volumetric sunbeams · AgX HDR.',
    vistas: SYLVA_VISTAS,
    async load(renderer, onProgress) {
      const bakedGI = await loadBakedGI(onProgress, this.bakedPath);
      return createForestScene(renderer, bakedGI, onProgress);
    },
  },
  {
    id: 'mall',
    shortName: 'Meridian',
    tag: 'Abandoned Mall',
    title: 'Meridian Galleria',
    kicker: 'Late Afternoon · Vaulted Skylight · C++ 4-Bounce GI',
    subtitle:
      'Wander a silent two-story 1990s shopping mall reclaimed by afternoon light. Broken skylight trusses cast geometric shadows across cracked terrazzo, a rain-filled fountain, overgrown palms, and walkable frozen escalators.',
    accent: '#5ad4c6',
    accentGlow: 'rgba(90, 212, 198, 0.30)',
    bakedPath: './media/baked/mall',
    techNote:
      '4-bounce C++ SAH-BVH skylight + 90s neon emissive NEE path-traced lightmap (384²) + 12,288 3D L1 SH probes · walkable two-level mezzanine · planar rainwater mirror.',
    vistas: MALL_VISTAS,
    async load(renderer, onProgress) {
      const bakedGI = await loadBakedGI(onProgress, this.bakedPath);
      return createArchScene('mall', renderer, bakedGI, onProgress);
    },
  },
  {
    id: 'club',
    shortName: 'Club Velour',
    tag: 'Empty Lounge',
    title: 'Club Velour',
    kicker: 'After Hours · Pure Neon Emissive GI · HDR',
    subtitle:
      'Step inside an empty subterranean velvet lounge long after closing time. Glowing magenta coves, a backlit amber cocktail bar, draped crimson cabanas, and a turning mirror ball shimmer across polished black marble.',
    accent: '#f06ba8',
    accentGlow: 'rgba(240, 107, 168, 0.32)',
    bakedPath: './media/baked/club',
    techNote:
      '100% indoor C++ 4-bounce emissive area-light NEE (432 neon & bar emitters) · 384² floor lightmap + 10,240 3D L1 SH probes · planar Nero Marquina marble mirror · orbiting mirror-ball sparkles.',
    vistas: CLUB_VISTAS,
    async load(renderer, onProgress) {
      const bakedGI = await loadBakedGI(onProgress, this.bakedPath);
      return createArchScene('club', renderer, bakedGI, onProgress);
    },
  },
  {
    id: 'london',
    shortName: 'London 1940',
    tag: 'Post-Blitz Dawn',
    title: 'London 1940',
    kicker: 'Smoky Sunrise · Blitz Morning · C++ 4-Bounce GI',
    subtitle:
      'Stand on a quiet rain-slicked London cobblestone street at dawn after an overnight raid. Low amber sunlight streams through roofless Victorian Gothic church arches past soot-stained brick, sandbags, glowing embers, and an intact red telephone box.',
    accent: '#e89152',
    accentGlow: 'rgba(232, 145, 82, 0.30)',
    bakedPath: './media/baked/london',
    techNote:
      '4-bounce C++ SAH-BVH dawn sky + smoldering hearth emissive GI (384² lightmap + 12,240 3D L1 SH probes) · planar cobblestone puddle mirrors · volumetric dawn shafts.',
    vistas: LONDON_VISTAS,
    async load(renderer, onProgress) {
      const bakedGI = await loadBakedGI(onProgress, this.bakedPath);
      return createArchScene('london', renderer, bakedGI, onProgress);
    },
  },
];

export function getWorldMeta(id) {
  return WORLDS.find((w) => w.id === id) || WORLDS[0];
}
