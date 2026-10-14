import {
  CERTIFIED_WORLDS_TAXONOMY,
  WorldSubFamily,
  findWorldSubFamily
} from '../data/certifiedWorldsTaxonomy.js';

export interface WorldParameters {
  terrainType: string;
  climateAtmosphere: string;
  architectureLevel: string;
  civilizationDensity: string;
  technologyLevel: string;
  energySystem: string;
  lightingMood: string;
  colorPalette: string;
  specialPhenomenon: string;
}

export const DEFAULT_WORLD_PARAMS: WorldParameters = {
  terrainType: 'Fluid Biomimetic Landforms & Smooth Geological Ridges',
  climateAtmosphere: 'Luminous Clear Stratosphere with Subtle Aurora Haze',
  architectureLevel: 'Seamless White Monocoque & Nano-Ceramic Megastructures',
  civilizationDensity: 'Integrated Polycentric Ecumenic Clusters',
  technologyLevel: 'Beyond 2126 Quantum-Magnetic Superconductivity',
  energySystem: 'Conducted Royal-Blue #2563EB Resonant Power Grids',
  lightingMood: 'Clinical High-Key Daylight with Crisp Atmospheric Depth',
  colorPalette: 'Pearl-White, Titanium-Gray, Dark Graphite, Royal-Blue Accents',
  specialPhenomenon: 'Subtle Violet Dimensional Stasis & Spatial Phasing'
};

export interface WorldCombinationSelection {
  cosmologieSubFamily: WorldSubFamily;
  ancrageSubFamily: WorldSubFamily;
  paradigmeSubFamily: WorldSubFamily;
  echelleSubFamily: WorldSubFamily;
}

export const getDefaultWorldSelection = (): WorldCombinationSelection => {
  const cosmo = findWorldSubFamily('cosmologie', 'tellurique-temperee') ||
    CERTIFIED_WORLDS_TAXONOMY[0].subCategories[0].families[0].children[0];
  const anc = findWorldSubFamily('ancrage', 'world-first-principles') ||
    CERTIFIED_WORLDS_TAXONOMY[1].subCategories[2].families[0].children[0];
  const para = findWorldSubFamily('paradigme', 'systemique-emergent') ||
    CERTIFIED_WORLDS_TAXONOMY[2].subCategories[3].families[0].children[0];
  const scale = findWorldSubFamily('echelle', 'full-planet-experience') ||
    CERTIFIED_WORLDS_TAXONOMY[3].subCategories[3].families[0].children[0];

  return {
    cosmologieSubFamily: cosmo,
    ancrageSubFamily: anc,
    paradigmeSubFamily: para,
    echelleSubFamily: scale
  };
};

export const generateSynthesizedWorldMasterPrompt = (
  selection: WorldCombinationSelection,
  params: WorldParameters
): {
  worldSignature: string;
  synthesizedSummaryFr: string;
  synthesizedSummaryEn: string;
  fullMasterPrompt: string;
} => {
  const c = selection.cosmologieSubFamily;
  const a = selection.ancrageSubFamily;
  const p = selection.paradigmeSubFamily;
  const s = selection.echelleSubFamily;

  const worldSignature = `WORLD-2126-${c.code.replace(/\./g, '')}-${a.code.replace(/\./g, '')}-${p.code.replace(/\./g, '')}-${s.code.replace(/\./g, '')}`;

  const synthesizedSummaryFr =
    `Un monde à l'échelle de [${s.title}], basé sur une cosmologie de type [${c.title}], ancré en tant que [${a.title}], et régi par le paradigme [${p.title}].`;

  const synthesizedSummaryEn =
    `A world framed at [${s.titleEn}] scale, built upon [${c.titleEn}] cosmology, grounded through [${a.titleEn}], and governed by the [${p.titleEn}] causal paradigm.`;

  const fullMasterPrompt =
`CERTIFIED WORLDS // MASTER WORLDBUILDING PROMPT — ${worldSignature}

================================================================================
IDENTITY & DESIGN GRAMMAR — BEYOND 2126 / CERTIFIED AESTHETIC
================================================================================
Generate a complete, fully unified 3D explorable world adhering strictly to the Certified Beyond 2126 design philosophy:
- Fluid minimalism, biomimicry, and aerodynamic monocoque architecture.
- Materials: Seamless pearl-white nano-ceramic hulls, titanium-gray structural skeletons, dark graphite cores, smoked panoramic glass.
- Energy & Phenomena: Royal-blue (#2563EB) luminescent circuits, conduits, and levitation fields; subtle violet dimensional stasis accents.
- Atmosphere & Lighting: Clinical atmospheric clarity, natural light scatter, realistic horizon curves, layered environmental storytelling.
- Absolute Coherence: Every component is part of ONE continuous world simulation, avoiding disconnected concept-art collages.

================================================================================
THE 4 FOUNDATIONAL ROOTS OF THIS WORLD
================================================================================
ROOT 01 — COSMOLOGIE (Topology & Physical Matter)
- Selection: ${c.title} (${c.titleEn}) [Code: ${c.code}]
- Definition: ${c.description}
- Key Geological & Structural Elements: ${c.elements.join(', ')}
- Physical Resolution Rules:
  * ${c.rules.join('\n  * ')}

ROOT 02 — ANCRAGE (Relation to Reality & Origin)
- Selection: ${a.title} (${a.titleEn}) [Code: ${a.code}]
- Definition: ${a.description}
- Anchoring Elements: ${a.elements.join(', ')}
- Reality Grounding Rules:
  * ${a.rules.join('\n  * ')}

ROOT 03 — PARADIGME (Governing Causal Engine & Technology/Magic)
- Selection: ${p.title} (${p.titleEn}) [Code: ${p.code}]
- Definition: ${p.description}
- Engine Elements: ${p.elements.join(', ')}
- Causal Rules:
  * ${p.rules.join('\n  * ')}

ROOT 04 — ÉCHELLE (Framing Scope & Breadth)
- Selection: ${s.title} (${s.titleEn}) [Code: ${s.code}]
- Definition: ${s.description}
- Scope Elements: ${s.elements.join(', ')}
- Scale Resolution Rules:
  * ${s.rules.join('\n  * ')}

================================================================================
SYNTHESIZED CAUSAL WORLD RULES
================================================================================
1. Topography & Biomes: The physical world adopts the [${c.title}] topology. Terrain morphs naturally under [${params.terrainType}], with biomes flowing seamlessly without arbitrary boundary cuts.
2. Climate & Hydrology: The weather, atmospheric pressure, and water networks follow [${params.climateAtmosphere}].
3. Architecture & Settlements: All built civilization conforms to [${params.architectureLevel}], integrated with the density pattern of [${params.civilizationDensity}].
4. Causal & Scientific Engine: Physical operations, transportation, and functional systems run on [${params.technologyLevel}] and [${p.titleEn}].
5. Energy Grid: Power distribution is channeled via [${params.energySystem}] with visible royal-blue conduits embedded into pavements and hulls.
6. Lighting & Ambience: Visual rendering emphasizes [${params.lightingMood}] utilizing the color palette [${params.colorPalette}].
7. Dimensional Phenomena: Any anomalous spatial or metaphysical activity manifests as [${params.specialPhenomenon}].

================================================================================
EXECUTION INSTRUCTIONS FOR 3D ENGINE / GENERATION MODEL
================================================================================
- Render a continuous, explorable landscape with high visual fidelity, natural perspective depth, and monumental sense of scale.
- Emphasize the harmony between natural biomimetic topography and advanced monocoque structural interventions.
- Ensure that the scale (${s.titleEn}) is respected: if planet-scale, preserve curvature and planetary atmospheric envelope; if local, provide micro-ergonomic functional detailing.
- Never output disjointed fragments or generic fantasy tropes; enforce the pure, sophisticated futuristic identity of Certified Beyond 2126.`;

  return {
    worldSignature,
    synthesizedSummaryFr,
    synthesizedSummaryEn,
    fullMasterPrompt
  };
};
