import { COSMOLOGIE_ROOT } from './roots/cosmologieRoot.js';
import { ANCRAGE_ROOT } from './roots/ancrageRoot.js';
import { PARADIGME_ROOT } from './roots/paradigmeRoot.js';
import { ECHELLE_ROOT } from './roots/echelleRoot.js';
import { WorldRoot, WorldSubFamily, WorldFamily, WorldSubCategory } from './worldsTaxonomyTypes.js';

export * from './worldsTaxonomyTypes.js';

export const CERTIFIED_WORLDS_TAXONOMY: WorldRoot[] = [
  COSMOLOGIE_ROOT,
  ANCRAGE_ROOT,
  PARADIGME_ROOT,
  ECHELLE_ROOT
];

// Helper to quickly find any sub-family by code or id across all roots
export const findWorldSubFamily = (rootId: string, subFamilyId: string): WorldSubFamily | null => {
  const root = CERTIFIED_WORLDS_TAXONOMY.find(r => r.id === rootId);
  if (!root) return null;
  for (const subCat of root.subCategories) {
    for (const family of subCat.families) {
      const match = family.children.find(c => c.id === subFamilyId);
      if (match) return match;
    }
  }
  return null;
};
