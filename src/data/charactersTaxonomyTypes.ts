export interface CharacterArchetypeItem {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  description: string;
  morphology: string;
  materialsAndSkin: string;
  limbsAndAppendages: string;
  headSensorsFace: string;
  clothingOrArmor: string;
  postureAndStance: string;
  scaleHeight: string;
  behaviorAndRole: string;
  beyond2126Rules: string[];
  masterPrompt: string;
}

export interface CharacterFamily {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  description: string;
  characters: CharacterArchetypeItem[];
}

export interface CharacterSubCategory {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  families: CharacterFamily[];
}

export interface CharacterRoot {
  id: 'humanite' | 'biomimicry' | 'monocoque' | 'architectural';
  number: string;
  code: string;
  title: string;
  titleEn: string;
  coreQuestion: string;
  description: string;
  color: string;
  accentHex: string;
  subCategories: CharacterSubCategory[];
}
