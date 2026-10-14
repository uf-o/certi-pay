// Types for Certified Worlds Universe Taxonomy
export interface WorldSubFamily {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  description: string;
  elements: string[];
  rules: string[];
  masterPrompt: string;
  sampleEnvironments?: string[];
}

export interface WorldFamily {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  description: string;
  children: WorldSubFamily[];
}

export interface WorldSubCategory {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  families: WorldFamily[];
}

export interface WorldRoot {
  id: 'cosmologie' | 'ancrage' | 'paradigme' | 'echelle';
  number: string;
  code: string;
  title: string;
  titleEn: string;
  coreQuestion: string;
  description: string;
  color: string;
  accentHex: string;
  subCategories: WorldSubCategory[];
}
