import { HUMANITE_CHARACTER_ROOT } from './characters/humaniteCharacterRoot.js';
import { BIOMIMICRY_CHARACTER_ROOT } from './characters/biomimicryCharacterRoot.js';
import { MONOCOQUE_CHARACTER_ROOT } from './characters/monocoqueCharacterRoot.js';
import { ARCHITECTURAL_CHARACTER_ROOT } from './characters/architecturalCharacterRoot.js';
import { CharacterRoot, CharacterArchetypeItem } from './charactersTaxonomyTypes.js';

export * from './charactersTaxonomyTypes.js';

export const CERTIFIED_CHARACTERS_TAXONOMY: CharacterRoot[] = [
  HUMANITE_CHARACTER_ROOT,
  BIOMIMICRY_CHARACTER_ROOT,
  MONOCOQUE_CHARACTER_ROOT,
  ARCHITECTURAL_CHARACTER_ROOT
];

export interface CharacterCustomParameters {
  genderOrIdentity: string;
  ageOrLifespan: string;
  bodyMorphology: string;
  skinOrCarapaceFinish: string;
  facialOrSensorFeatures: string;
  clothingOrArmorDetail: string;
  specialAuraOrEnergy: string;
  poseAndAction: string;
}

export const DEFAULT_CHARACTER_PARAMS: CharacterCustomParameters = {
  genderOrIdentity: 'Androgyne Sculptural Beyond 2126',
  ageOrLifespan: 'Age Biologique Suspendu / Éternel Transcendant',
  bodyMorphology: 'Athlétique Épuré, Proportions Dorées Fluides',
  skinOrCarapaceFinish: 'Nano-Céramique Blanche Nacrée & Titane Poli',
  facialOrSensorFeatures: 'Regard Iris Photonique Bleu Roi #2563EB & Lignes de Données',
  clothingOrArmorDetail: 'Combinaison Seconde Peau Monocoque sans Couture avec Revers Graphite',
  specialAuraOrEnergy: 'Conduits d’Énergie Royaux Bleus et Auras Violettes Dimensionnelles',
  poseAndAction: 'Debout en Alerte Calme, Présence Majestueuse et Souveraine'
};

export const generateSynthesizedCharacterMasterPrompt = (
  character: CharacterArchetypeItem,
  root: CharacterRoot,
  params: CharacterCustomParameters
): {
  characterSignature: string;
  fullMasterPrompt: string;
} => {
  const characterSignature = `CHAR-2126-${root.code}-${character.code.replace(/\./g, '')}`;

  const fullMasterPrompt =
`CERTIFIED CHARACTERS // MASTER 3D CHARACTER PROMPT — ${characterSignature}

================================================================================
IDENTITY & CHARACTER ESSENCE — BEYOND 2126 / CERTIFIED AESTHETIC
================================================================================
Generate a complete, fully unified, photorealistic full-body 3D character asset strictly adhering to the Certified Beyond 2126 design philosophy:
- Fluid minimalism, biomimicry, and aerodynamic monocoque anatomical continuity.
- Materials: Seamless pearl-white nano-ceramic shells, brushed titanium skeletal armatures, dark graphite joint couplings, and smoked panoramic glass viewports.
- Energy System: Integrated royal-blue (#2563EB) photonic channels and subtle violet dimensional phasing accents.
- Philosophy: The character is constructed as a coherent organic or synthetic biological architecture, avoiding generic fantasy tropes or disjointed concept-art clichés.

================================================================================
ANATOMICAL HIERARCHY
================================================================================
ROOT CLASSIFICATION: ${root.title} (${root.titleEn}) [${root.code}]
CHARACTER ARCHETYPE: ${character.title} (${character.titleEn}) [${character.code}]
ROLE & FUNCTION: ${character.behaviorAndRole}
SCALE & PROPORTIONS: ${character.scaleHeight}

1. BASE MORPHOLOGY & SILHOUETTE:
   ${character.morphology}
   Custom Tuning: ${params.bodyMorphology} (${params.genderOrIdentity}, ${params.ageOrLifespan})

2. SURFACE MATERIALS & DERMAL LAYERS:
   ${character.materialsAndSkin}
   Custom Finish: ${params.skinOrCarapaceFinish}

3. LIMBS, JOINTS & APPENDAGES:
   ${character.limbsAndAppendages}

4. HEAD, FACE & SENSORY MATRIX:
   ${character.headSensorsFace}
   Custom Facial Features: ${params.facialOrSensorFeatures}

5. ATTIRE, ARMOR & SHELL MONOCOQUE:
   ${character.clothingOrArmor}
   Custom Details: ${params.clothingOrArmorDetail}

6. POSE, STANCE & DYNAMICS:
   ${character.postureAndStance}
   Active Pose: ${params.poseAndAction}

7. ENERGY & PHENOMENOLOGICAL ACCENTS:
   ${params.specialAuraOrEnergy}

================================================================================
MANDATORY 3D RESOLUTION RULES (BEYOND 2126 DISCIPLINE)
================================================================================
${character.beyond2126Rules.map(r => `* ${r}`).join('\n')}

================================================================================
STANDALONE 3D GENERATION PROMPT (READY FOR 3D AI / RENDER ENGINE)
================================================================================
${character.masterPrompt}`;

  return {
    characterSignature,
    fullMasterPrompt
  };
};
