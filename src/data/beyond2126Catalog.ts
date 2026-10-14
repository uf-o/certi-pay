import { BeyondCategoryType, BeyondSubCategory, Beyond3DItem } from '../types.js';

export interface BeyondCategoryMeta {
  id: BeyondCategoryType;
  name: string;
  nameEn: string;
  iconName: string;
  badge: string;
  colorHex: string;
  description: string;
  descriptionEn: string;
  designPillars: string[];
}

export const BEYOND_CATEGORIES: BeyondCategoryMeta[] = [
  {
    id: 'objets',
    name: 'Objets Futuristes',
    nameEn: 'Futuristic Objects',
    iconName: 'Rocket',
    badge: 'MONOCOQUE // 01',
    colorHex: '#2563EB',
    description: 'Véhicules lévitants, neutralisateurs bio-photoniques, outils quantiques et modules monocoques sans visserie.',
    descriptionEn: 'Levitating vehicles, bio-photonic neutralizers, quantum tools, and monocoque modules with zero visible screws.',
    designPillars: [
      'Châssis monocoque moulé continu sans aucune jointure',
      'Anneaux de lévitation magnétique (torus) à propulsion fluide',
      'Cœur d’énergie central visible (sphère ou cylindre quantique)',
      'Finitions blanc perle, titane brossé et verre fumé'
    ]
  },
  {
    id: 'personnages',
    name: 'Personnages Augmentés',
    nameEn: 'Augmented Characters',
    iconName: 'UserCheck',
    badge: 'HUMANITÉ 2126 // 02',
    colorHex: '#7C3AED',
    description: 'Silhouettes élancées, combinaisons techniques blanches monopièces, interfaces neurales cliniques et lignes de flux bleu roi.',
    descriptionEn: 'Slender silhouettes, seamless technical white suits, clinical neural implants, and royal blue data lines.',
    designPillars: [
      'Postures assurées, géométrie anatomique élancée et fluide',
      'Combinaisons monoblocs en composites techniques souples',
      'Lignes de données lumineuses (Bleu Certified #2563EB) aux poignets/col',
      'Implants oculaires et temporels épurés, zéro cyberpunk agressif'
    ]
  },
  {
    id: 'animaux',
    name: 'Faune 2126 & Biomécanique',
    nameEn: '2126 Fauna & Soft Biomechanics',
    iconName: 'Sparkles',
    badge: 'BIOMIMICRY // 03',
    colorHex: '#8B5CF6',
    description: 'Créatures douces à squelette de titane visible, derme de fibres optiques, nageoires évasées et yeux à lentille bleu roi.',
    descriptionEn: 'Gentle biomechanical fauna with visible titanium frames, optical fiber coats, flaring fins, and royal blue lens eyes.',
    designPillars: [
      'Surfaces épurées remplaçant écailles et poils par du composite satiné',
      'Squelettes en titane visibles sous derme translucide',
      'Bioluminescence pulsante et coussinets magnétiques lévitants',
      'Aérodynamisme marin transposé à la gravité zéro'
    ]
  },
  {
    id: 'paysages',
    name: 'Paysages & Architecture',
    nameEn: 'Landscapes & Megastructures',
    iconName: 'Building2',
    badge: 'ARCHITECTURAL // 04',
    colorHex: '#0F172A',
    description: 'Tours monocoques monolithiques, stations spatiales toriques, dômes en verre fumé et rubans routiers supraconducteurs.',
    descriptionEn: 'Monolithic monocoque spires, toroidal space stations, smoked glass biodomes, and floating superconductor transit ribbons.',
    designPillars: [
      'Structures monolithiques blanches aux découpes organiques fluides',
      'Angles nets et registrables (rounded-none) mêlés à des courbes en S',
      'Stations toriques lévitantes sans attaches terrestres directes',
      'Voies de transit dessinées par des lignes de flux lumineuses bleues'
    ]
  }
];

export const BEYOND_SUB_CATEGORIES: BeyondSubCategory[] = [
  // --- OBJETS (5 Sous-catégories) ---
  {
    id: 'obj_vehicules',
    categoryId: 'objets',
    name: 'Véhicules Lévitants & Glisseurs',
    nameEn: 'Levitating Vehicles & Gliders',
    iconName: 'Compass',
    description: 'Vaisseaux spatiaux monocoques, vélos bio-squelettes, speeders urbains et pods magnétiques.',
    descriptionEn: 'Monocoque starships, bio-skeletal bikes, urban speeders, and magnetic pods.',
    designRules: 'Courbes aérodynamiques en goutte, anneaux de propulsion toriques magnétiques à l’avant et l’arrière.'
  },
  {
    id: 'obj_armes',
    categoryId: 'objets',
    name: 'Neutralisateurs & Systèmes de Défense',
    nameEn: 'Neutralizers & Defense Systems',
    iconName: 'Shield',
    description: 'Neutralisateurs organiques céphalo-pulse, projecteurs à impulsion statique et confinements d’ondes.',
    descriptionEn: 'Cephalo-pulse neutralizers, static impulse projectors, and magnetic confinement fields.',
    designRules: 'Silhouette inspirée du calmar, double lentille de collimation, poignée monobloc sans détente mécanique apparente.'
  },
  {
    id: 'obj_outils',
    categoryId: 'objets',
    name: 'Outils Quantiques & Diagnostics',
    nameEn: 'Quantum Tools & Diagnostics',
    iconName: 'Cpu',
    description: 'Scanneurs médicaux moléculaires, manipulateurs de champ graviton et cartographes holographiques.',
    descriptionEn: 'Molecular medical scanners, graviton field manipulators, and holographic cartographers.',
    designRules: 'Anneau de mesure en lévitation, affichage d’ondes holographiques #2563EB, châssis titane ultraléger.'
  },
  {
    id: 'obj_drones',
    categoryId: 'objets',
    name: 'Drones & Sentinelles Autonomes',
    nameEn: 'Drones & Autonomous Sentinels',
    iconName: 'Radio',
    description: 'Micro-drones Nanolise X-7, sondes chronos et observateurs atmosphériques silencieux.',
    descriptionEn: 'Nanolise X-7 micro-drones, chronos probes, and silent atmospheric observers.',
    designRules: 'Œil optique unique en verre noir profond, rotorless propulsion magnétique à double anneau réactif.'
  },
  {
    id: 'obj_habitat',
    categoryId: 'objets',
    name: 'Habitat & Mobilier Monocoque',
    nameEn: 'Habitat & Monocoque Furniture',
    iconName: 'Armchair',
    description: 'Pods de régénération stasis, sièges ergonomiques gravitationnels et pupitres de commande froids.',
    descriptionEn: 'Stasis regeneration pods, gravitational ergonomic loungers, and cold glass control consoles.',
    designRules: 'Matériaux thermorégulés, assises moulées sans coutures, embase en flottaison électrostatique passive.'
  },

  // --- PERSONNAGES (4 Sous-catégories) ---
  {
    id: 'pers_pilotes',
    categoryId: 'personnages',
    name: 'Pilotes & Navigateurs d’Orbite',
    nameEn: 'Pilots & Orbital Navigators',
    iconName: 'Plane',
    description: 'Opérateurs de vol subluminique, casques à visière fumée et combinaisons de pressurisation continue.',
    descriptionEn: 'Subluminal flight operators, smoked-visor helmets, and continuous pressurization suits.',
    designRules: 'Visière monobloc sans charnière, connecteurs neuronaux dorsaux affleurants, lignes de données certifiées.'
  },
  {
    id: 'pers_scientifiques',
    categoryId: 'personnages',
    name: 'Scientifiques & Ingénieurs Quantiques',
    nameEn: 'Scientists & Quantum Engineers',
    iconName: 'Atom',
    description: 'Physiciens des singularités, généticiens synthétiques et architectes de données stellaires.',
    descriptionEn: 'Singularity physicists, synthetic geneticists, and stellar data architects.',
    designRules: 'Robes techniques asymétriques en polymère blanc, interfaces palmaires holographiques projetées.'
  },
  {
    id: 'pers_diplomates',
    categoryId: 'personnages',
    name: 'Diplomates & Émissaires de la Fédération',
    nameEn: 'Diplomats & Federation Emissaries',
    iconName: 'Award',
    description: 'Médiateurs de traités interplanétaires, juges Certified et archontes de neutralité 0.00%.',
    descriptionEn: 'Interplanetary treaty mediators, Certified arbiters, and 0.00% neutrality archons.',
    designRules: 'Draperie sculpturale blanche, col montant rigide, sceau d’authenticité en lévitation thoracique.'
  },
  {
    id: 'pers_citoyens',
    categoryId: 'personnages',
    name: 'Citoyens Augmentés & Synthétiques',
    nameEn: 'Augmented Citizens & Synthetics',
    iconName: 'Users',
    description: 'Habitants des cités orbitales, androïdes compagnons et spécialistes de maintenance nano-cellulaire.',
    descriptionEn: 'Orbital city residents, companion androids, and nano-cellular maintenance specialists.',
    designRules: 'Derme satiné blanc opalin, discrètes micro-incisions luminescentes, gestuelle calme et géométrique.'
  },

  // --- ANIMAUX (4 Sous-catégories) ---
  {
    id: 'anim_felins',
    categoryId: 'animaux',
    name: 'Félins & Prédateurs Bio-Optiques',
    nameEn: 'Felines & Bio-Optical Predators',
    iconName: 'Cat',
    description: 'Panthères de silice, guépards supraconducteurs et lynx de surveillance à fibres optiques.',
    descriptionEn: 'Silica panthers, superconducting cheetahs, and optical-fiber surveillance lynxes.',
    designRules: 'Ligne vertébrale flexible en titane articulé, yeux lentilles bleu roi #2563EB, démarche silencieuse sans friction.'
  },
  {
    id: 'anim_marins',
    categoryId: 'animaux',
    name: 'Faune Marine & Créatures Abyssales',
    nameEn: 'Marine Fauna & Abyssal Creatures',
    iconName: 'Fish',
    description: 'Raies manta lévitantes, calmars photoniques et cétacés aériens naviguant dans les strates denses.',
    descriptionEn: 'Levitating manta rays, photonic squids, and aerial cetaceans gliding through dense atmospheres.',
    designRules: 'Bord d’attaque effilé, ondulation sinusoïdale pure, bioluminescence vert émeraude #7C3AED.'
  },
  {
    id: 'anim_oiseaux',
    categoryId: 'animaux',
    name: 'Oiseaux & Rapaces à Squelette Titane',
    nameEn: 'Birds & Titanium-Frame Raptors',
    iconName: 'Feather',
    description: 'Faucons à carlingue en goutte d’eau, colombes d’énergie cohérente et albatros stratosphériques.',
    descriptionEn: 'Teardrop-fuselage falcons, coherent energy doves, and stratospheric albatrosses.',
    designRules: 'Plumes remplacées par des lames translucides en polymère, anneau de poussée magnétique sous le bréchet.'
  },
  {
    id: 'anim_insectes',
    categoryId: 'animaux',
    name: 'Insectoïdes & Faune Nanométrique',
    nameEn: 'Insectoids & Nanometric Fauna',
    iconName: 'Bug',
    description: 'Scarabées pollinisateurs à carapace de perle, papillons solaires et libellules de cartographie.',
    descriptionEn: 'Pearl-shell pollinator beetles, solar butterflies, and cartography dragonflies.',
    designRules: 'Ailes photovoltaïques ultra-minces, micro-cœur pulsant, déplacements angulaires ultra-rapides.'
  },

  // --- PAYSAGES (4 Sous-catégories) ---
  {
    id: 'pays_megalithes',
    categoryId: 'paysages',
    name: 'Mégalithes Urbains & Tours Monocoques',
    nameEn: 'Urban Megaliths & Monocoque Spires',
    iconName: 'Building',
    description: 'Spires supraconductrices, obélisques flottants et complexes verticaux sans découpes de fenêtres brutes.',
    descriptionEn: 'Superconducting spires, floating obelisks, and window-free monolithic vertical hubs.',
    designRules: 'Arêtes nettes registrables (rounded-none), découpes de ventilation elliptiques en retrait, socle en flottaison.'
  },
  {
    id: 'pays_spatial',
    categoryId: 'paysages',
    name: 'Infrastructures Spatiales & Anneaux Toriques',
    nameEn: 'Space Hubs & Toroidal Rings',
    iconName: 'Globe',
    description: 'Stations spatiales toroïdales, ascenseurs orbitaux sans câbles et astroports de synchronisation.',
    descriptionEn: 'Toroidal orbital stations, wireless space elevators, and synchronization spaceports.',
    designRules: 'Grands tores blancs à symétrie axiale, faisceau central de confinement photonique, baies d’amarrage magnétiques.'
  },
  {
    id: 'pays_domes',
    categoryId: 'paysages',
    name: 'Dômes Bio-Écologiques & Arches',
    nameEn: 'Bio-Ecological Domes & Arches',
    iconName: 'Tent',
    description: 'Biosphères protégées en polymère transparent fumé, arches de transition atmosphérique et serres suspendues.',
    descriptionEn: 'Protected smoked-polymer biospheres, atmospheric transition arches, and suspended purplehouse pods.',
    designRules: 'Courbures paraboliques continues, membrures extérieures blanches sans boulons, brume lumineuse interne.'
  },
  {
    id: 'pays_reseaux',
    categoryId: 'paysages',
    name: 'Réseaux Énergétiques & Voies de Circulation',
    nameEn: 'Energy Grids & Transit Ribbons',
    iconName: 'GitBranch',
    description: 'Pylônes de téléportation de flux, échangeurs magnétiques suspendus et phares d’alignement sub-orbital.',
    descriptionEn: 'Flux transfer pylons, suspended magnetic interchanges, and sub-orbital alignment beacons.',
    designRules: 'Rubans blancs sans piliers porteurs directs, lignes de sol luminescentes bleu roi traçant les vecteurs de vol.'
  }
];

// ==========================================
// EXHAUSTIVE CATALOG OF FLAGSHIP 3D DESIGNS
// ==========================================
export const BEYOND_CATALOG_ITEMS: Beyond3DItem[] = [
  // --- OBJETS : VÉHICULES ---
  {
    id: 'item-gw-2126',
    categoryId: 'objets',
    subCategoryId: 'obj_vehicules',
    name: 'Gravity Weaver 2126',
    nameEn: 'Gravity Weaver 2126',
    modelCode: 'GW-2126-ALPHA',
    statusTag: 'OFFICIEL // CERTIFIÉ',
    year: '2126',
    shortDesc: 'Vaisseau monocoque d’exploration longue portée propulsé par deux anneaux de lévitation magnétique et un réacteur à singularité émeraude.',
    shortDescEn: 'Long-range monocoque exploration vessel propelled by dual magnetic levitation rings and an purple singularity core.',
    technicalGrammar: {
      monocoque: 'Fuselage moulé continu en composite céramique-polymère blanc perle (#FFFFFF), zéro jointure, zéro visserie.',
      levitation: 'Double anneau torique supraconducteur avant/arrière générant un champ répulsif à 450 kHz.',
      biomimicry: 'Aérodynamisme inspiré de la raie aigle et du fuselage hydrodynamique des cétacés.',
      energyCore: 'Noyau sphérique central émettant une résonance vert succès (#7C3AED) à zéro émission.',
      interface: 'Verrière monobloc en verre noir fumé avec lentille photonique frontale à balayage bleu (#2563EB).'
    },
    dimensions: { length: '12.4 m', width: '4.8 m', height: '2.6 m', mass: '3 850 kg' },
    materials: ['Blanc Perle Composite', 'Titane Brossé Grade 9', 'Verre Fumé Polarisé', 'Alliage Supraconducteur'],
    certHash: 'SHA256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
    sculptArchetype: 'manta_ship',
    defaultParams: {
      scale: 1,
      bodyLength: 4.6,
      bodyWidth: 1.8,
      ringCount: 2,
      ringRadius: 1.7,
      coreType: 'spherical',
      coreIntensity: 1.2,
      materialFinish: 'pearl_white',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },
  {
    id: 'item-aerospine-7',
    categoryId: 'objets',
    subCategoryId: 'obj_vehicules',
    name: 'AeroSpine-7 Bio-Glisseur',
    nameEn: 'AeroSpine-7 Bio-Glider',
    modelCode: 'AS-7-SPECS',
    statusTag: 'HOMOLOGUÉ',
    year: '2124',
    shortDesc: 'Monoplace urbain ultra-léger inspiré de la structure vertébrale d’une raie manta avec guidon haptique suspendu.',
    shortDescEn: 'Ultralight urban single-seater inspired by a manta ray spinal structure with suspended haptic handlebars.',
    technicalGrammar: {
      monocoque: 'Arête dorsale continue en titane usiné recouverte d’un derme blanc perle sans rupture mécanique.',
      levitation: 'Anneau de flottaison ventral unique avec stabilisateurs magnétiques latéraux.',
      biomimicry: 'Courbures en S reprenant l’anatomie squelettique des poissons batoïdes.',
      energyCore: 'Microréacteur torique logé sous la selle ergonomique.',
      interface: 'Affichage tête-haute projeté directement sur la rétine du pilote via faisceau bleu Certified.'
    },
    dimensions: { length: '2.9 m', width: '1.2 m', height: '0.95 m', mass: '82 kg' },
    materials: ['Titane Aérospatial', 'Fibre de Silice', 'Polymère Élastomère Blanc'],
    certHash: 'SHA256:3a1b8c9d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b',
    sculptArchetype: 'speeder',
    defaultParams: {
      scale: 1,
      bodyLength: 3.4,
      bodyWidth: 1.1,
      ringCount: 2,
      ringRadius: 1.2,
      coreType: 'cylindrical',
      coreIntensity: 0.9,
      materialFinish: 'titanium_brushed',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },
  {
    id: 'item-stratos-speeder',
    categoryId: 'objets',
    subCategoryId: 'obj_vehicules',
    name: 'Speeder Urbain Stratos V',
    nameEn: 'Stratos V Urban Speeder',
    modelCode: 'ST-V-2125',
    statusTag: 'OFFICIEL // CERTIFIÉ',
    year: '2125',
    shortDesc: 'Véhicule de transit métropolitain à lévitation passive sur rails magnétiques invisibles à 320 km/h.',
    shortDescEn: 'Metropolitan transit craft with passive magnetic levitation over invisible flux paths at 320 km/h.',
    technicalGrammar: {
      monocoque: 'Coque ovoïde étirée avec prise d’air laminaire ventrale et écope d’évacuation silencieuse.',
      levitation: 'Patin quadripolaire à induction supraconductrice sans contact avec la chaussée.',
      biomimicry: 'Profil inspiré du dauphin souffleur et des squales pélagiques.',
      energyCore: 'Double cellule à hydrogène solide avec résonateur bleu roi (#2563EB).',
      interface: 'Portières papillon intégrées par scellage électro-adhésif sans poignée.'
    },
    dimensions: { length: '5.2 m', width: '2.1 m', height: '1.3 m', mass: '1 120 kg' },
    materials: ['Blanc Perle Composite', 'Gris Titane Mat', 'Verre Fumé'],
    certHash: 'SHA256:8b4c7d2e1f9a0b3c6d5e8f1a4b7c0d3e6f9a2b5c8d1e4f7a0b3c6d9e2f5a8b1c',
    sculptArchetype: 'speeder',
    defaultParams: {
      scale: 1,
      bodyLength: 4.8,
      bodyWidth: 1.6,
      ringCount: 3,
      ringRadius: 1.4,
      coreType: 'spherical',
      coreIntensity: 1.1,
      materialFinish: 'pearl_white',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },

  // --- OBJETS : ARMES & NEUTRALISATEURS ---
  {
    id: 'item-neutralizer-cephalo',
    categoryId: 'objets',
    subCategoryId: 'obj_armes',
    name: 'Neutralisateur Céphalo-Pulse',
    nameEn: 'Cephalo-Pulse Neutralizer',
    modelCode: 'CPN-99-MK2',
    statusTag: 'RÈGLEMENT CIVIQUE',
    year: '2126',
    shortDesc: 'Dispositif défensif non létal désactivant les systèmes électroniques et neutralisant les tensions motrices sans choc thermique.',
    shortDescEn: 'Non-lethal defensive tool disabling electronics and neutralizing motor tension without thermal shock.',
    technicalGrammar: {
      monocoque: 'Corps moulé blanc en polymère haute densité rappelant la silhouette hydrodynamique d’un calmar.',
      levitation: 'Émetteur avant monté sur anneau gyroscopique flottant à alignement inertiel.',
      biomimicry: 'Tentacules stabilisatrices rigides canalisant le gradient électromagnétique.',
      energyCore: 'Cellule centrale cylindrique à plasma froid vert Certified (#7C3AED).',
      interface: 'Déclencheur capacitif biométrique sensitif intégré dans la masse de la crosse.'
    },
    dimensions: { length: '0.68 m', width: '0.18 m', height: '0.24 m', mass: '2.1 kg' },
    materials: ['Composite Électro-Céramique', 'Noyau Verre Borosilicaté', 'Titane Usiné'],
    certHash: 'SHA256:1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    sculptArchetype: 'weapon_neutralizer',
    defaultParams: {
      scale: 1,
      bodyLength: 2.8,
      bodyWidth: 0.7,
      ringCount: 1,
      ringRadius: 0.9,
      coreType: 'cylindrical',
      coreIntensity: 1.4,
      materialFinish: 'pearl_white',
      energyColor: 'success_purple',
      wireframe: false,
      levitationAnimation: false,
      pulseAnimation: true
    }
  },
  {
    id: 'item-impulse-projector',
    categoryId: 'objets',
    subCategoryId: 'obj_armes',
    name: 'Projecteur Statique à Ondes Guidées',
    nameEn: 'Guided Wave Static Projector',
    modelCode: 'STP-ION-4',
    statusTag: 'OFFICIEL // CERTIFIÉ',
    year: '2125',
    shortDesc: 'Générateur de cône de confinement temporaire pour interception de drones erratiques ou sécurisation périmétrique.',
    shortDescEn: 'Temporary containment cone emitter for errant drone interception or perimeter security.',
    technicalGrammar: {
      monocoque: 'Fuselage longitudinal à triple carénage lisse en céramique blanche mate.',
      levitation: 'Berceau d’équilibrage gravitationnel annulant le recul par compensation vectorielle.',
      biomimicry: 'Naseaux de dispersion inspirés de la cavité buccale des cétacés à fanons.',
      energyCore: 'Condensateur toroïdal bleu profond (#2563EB) à décharge graduelle contrôlée.',
      interface: 'Optique de visée holographique collimatée à correction de parallaxe dynamique.'
    },
    dimensions: { length: '0.92 m', width: '0.22 m', height: '0.29 m', mass: '3.4 kg' },
    materials: ['Céramique Blanche Frittée', 'Silicone Haute Rigidité', 'Émetteur Supraconducteur'],
    certHash: 'SHA256:9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b',
    sculptArchetype: 'weapon_neutralizer',
    defaultParams: {
      scale: 1,
      bodyLength: 3.2,
      bodyWidth: 0.85,
      ringCount: 2,
      ringRadius: 1.0,
      coreType: 'toroidal',
      coreIntensity: 1.0,
      materialFinish: 'titanium_brushed',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: false,
      pulseAnimation: true
    }
  },

  // --- OBJETS : OUTILS QUANTIQUES ---
  {
    id: 'item-scanner-omnis',
    categoryId: 'objets',
    subCategoryId: 'obj_outils',
    name: 'Scanner Moléculaire Omnis Bio-Scan',
    nameEn: 'Omnis Bio-Scan Molecular Scanner',
    modelCode: 'OBS-2126-Q',
    statusTag: 'MÉDICAL // CERTIFIÉ',
    year: '2126',
    shortDesc: 'Appareil de diagnostic cellulaire instantané scannant le génome et les métabolites par résonance photonique.',
    shortDescEn: 'Instant cellular diagnostic unit scanning genome and metabolites via photonic resonance.',
    technicalGrammar: {
      monocoque: 'Anneau de mesure extérieur entièrement monobloc en titane blanc médical sans vis.',
      levitation: 'Sonde de focalisation centrale en lévitation continue au milieu de l’anneau.',
      biomimicry: 'Disposition des capteurs en spirale logarithmique inspirée de la coquille du nautile.',
      energyCore: 'Cristal photonique pulsant en vert émeraude (#7C3AED) indiquant la calibration.',
      interface: 'Affichage des données sur écran tactile translucide en verre borosilicaté poli.'
    },
    dimensions: { length: '0.45 m', width: '0.45 m', height: '0.12 m', mass: '1.4 kg' },
    materials: ['Titane Anodisé Blanc', 'Cristal de Silice Synthétique', 'Polymère Antibactérien'],
    certHash: 'SHA256:4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e',
    sculptArchetype: 'scanner_medical',
    defaultParams: {
      scale: 1,
      bodyLength: 2.2,
      bodyWidth: 2.2,
      ringCount: 2,
      ringRadius: 1.4,
      coreType: 'crystalline',
      coreIntensity: 1.3,
      materialFinish: 'pearl_white',
      energyColor: 'success_purple',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },
  {
    id: 'item-cartographe-3d',
    categoryId: 'objets',
    subCategoryId: 'obj_outils',
    name: 'Balise Cartographique Volumétrique 3D',
    nameEn: '3D Volumetric Mapping Beacon',
    modelCode: 'VMB-GEO-X',
    statusTag: 'OFFICIEL // CERTIFIÉ',
    year: '2125',
    shortDesc: 'Borne topographique lévitante déployant un maillage laser micrométrique pour cartographie spatiale et urbaine.',
    shortDescEn: 'Levitating topographic beacon casting a micrometric laser mesh for spatial and urban surveying.',
    technicalGrammar: {
      monocoque: 'Structure en goutte verticale avec fentes radiales émettrices biseautées.',
      levitation: 'Flotte à 1,5 mètre du sol par compensation de gravité ambiante.',
      biomimicry: 'Profil effilé inspiré des graines aérodynamiques et des cônes de conifères.',
      energyCore: 'Noyau rotatif émettant des impulsions bleu roi (#2563EB) synchronisées.',
      interface: 'Télécommande neurale ou liaison directe avec la console de vol.'
    },
    dimensions: { length: '0.35 m', width: '0.35 m', height: '0.85 m', mass: '2.8 kg' },
    materials: ['Aluminium-Lithium Forgé', 'Lentilles Saphir', 'Bobines Supraconductrices'],
    certHash: 'SHA256:7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b',
    sculptArchetype: 'scanner_medical',
    defaultParams: {
      scale: 1,
      bodyLength: 2.6,
      bodyWidth: 1.2,
      ringCount: 2,
      ringRadius: 1.1,
      coreType: 'spherical',
      coreIntensity: 1.2,
      materialFinish: 'titanium_brushed',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },

  // --- OBJETS : DRONES & SENTINELLES ---
  {
    id: 'item-nanolise-x7',
    categoryId: 'objets',
    subCategoryId: 'obj_drones',
    name: 'Micro-Drone Sentinelle Nanolise X-7',
    nameEn: 'Nanolise X-7 Micro-Sentinel Drone',
    modelCode: 'NX-7-RECON',
    statusTag: 'HOMOLOGUÉ // ZERO-NOISE',
    year: '2126',
    shortDesc: 'Sonde de surveillance atmosphérique à propulsion silencieuse et œil optique sphérique en verre fumé profond.',
    shortDescEn: 'Silent atmospheric surveillance probe featuring an all-black spherical optical lens eye.',
    technicalGrammar: {
      monocoque: 'Coque bivalve en composite blanc satiné scellée sous vide sans le moindre écrou.',
      levitation: 'Anneau magnétique périphérique stabilisant le vol sans déplacement d’air audible.',
      biomimicry: 'Forme de méduse hydrodynamique inversée avec filaments de mesure postérieurs.',
      energyCore: 'Puce d’énergie isotopique scellée au centre, avec halo ultraviolet.',
      interface: 'Lentille optique unique noire obsidienne (#0F172A) à focale continue.'
    },
    dimensions: { length: '0.42 m', width: '0.38 m', height: '0.32 m', mass: '0.85 kg' },
    materials: ['Polymère Blanc Satiné', 'Verre Noir Obsidienne', 'Filaments Silice Translucides'],
    certHash: 'SHA256:5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f',
    sculptArchetype: 'drone_calmar',
    defaultParams: {
      scale: 1,
      bodyLength: 2.2,
      bodyWidth: 1.4,
      ringCount: 1,
      ringRadius: 1.2,
      coreType: 'spherical',
      coreIntensity: 1.5,
      materialFinish: 'pearl_white',
      energyColor: 'ultraviolet',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },

  // --- OBJETS : HABITAT & MOBILIER ---
  {
    id: 'item-seat-stasis',
    categoryId: 'objets',
    subCategoryId: 'obj_habitat',
    name: 'Fauteuil Gravitationnel Monocoque AURA',
    nameEn: 'AURA Monocoque Gravitational Lounger',
    modelCode: 'AURA-SEAT-2126',
    statusTag: 'DESIGN OFFICIEL',
    year: '2126',
    shortDesc: 'Assise biomimétique moulée épousant la colonne vertébrale, flottant à 30 cm du sol sur matelas électrostatique.',
    shortDescEn: 'Biomimetic molded lounger contouring the spine, floating 30 cm above ground on an electrostatic bed.',
    technicalGrammar: {
      monocoque: 'Coque dorsale et assise fusionnées en une seule bande sinueuse blanche continue.',
      levitation: 'Base de flottaison à champ répulsif étalonné sur la masse de l’utilisateur.',
      biomimicry: 'Ligne inspirée de la courbure vertébrale des mammifères marins au repos.',
      energyCore: 'Module d’équilibrage intégré sous l’embase à luminescence bleu discret.',
      interface: 'Commandes haptiques invisibles sous le revêtement de l’accoudoir droit.'
    },
    dimensions: { length: '1.85 m', width: '0.78 m', height: '0.92 m', mass: '34 kg' },
    materials: ['Élastomère Blanc Thermorégulé', 'Fibre de Verre Haute Résistance', 'Plaque Titane'],
    certHash: 'SHA256:2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a',
    sculptArchetype: 'levitating_seat',
    defaultParams: {
      scale: 1,
      bodyLength: 3.2,
      bodyWidth: 1.4,
      ringCount: 1,
      ringRadius: 1.3,
      coreType: 'spherical',
      coreIntensity: 0.8,
      materialFinish: 'pearl_white',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: false
    }
  },

  // --- PERSONNAGES : PILOTES & NAVIGATEURS ---
  {
    id: 'item-pers-pilot-lyra',
    categoryId: 'personnages',
    subCategoryId: 'pers_pilotes',
    name: 'Pilote d’Orbite Lyra Vane',
    nameEn: 'Orbital Pilot Lyra Vane',
    modelCode: 'PERS-PILOT-01',
    statusTag: 'OFFICIEL // CERTIFIÉ',
    year: '2126',
    shortDesc: 'Pilote chevronnée vêtue d’une combinaison pressurisée blanche monobloc, avec casque à visière fumée et lignes de données bleues.',
    shortDescEn: 'Senior flight pilot in a seamless white pressurized suit, smoked-visor helmet, and royal blue data conduits.',
    technicalGrammar: {
      monocoque: 'Combinaison technique en polymère scellé sans coutures ni fermetures à glissière visibles.',
      levitation: 'Bottes à semelles magnétiques assurant l’ancrage ou la flottaison en apesanteur.',
      biomimicry: 'Lignes musculaires soulignées par des bandes de tension élastomères.',
      energyCore: 'Micro-générateur de survie logé au creux des vertèbres lombaires.',
      interface: 'Casque monobloc blanc avec visière intégrale noir obsidienne et HUD neural.'
    },
    dimensions: { length: '0.45 m', width: '0.55 m', height: '1.82 m', mass: '64 kg' },
    materials: ['Polymère Aérospatial Blanc', 'Polycarbonate Fumé', 'Fibres Conductrices Bleues'],
    certHash: 'SHA256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    sculptArchetype: 'character_pilot',
    defaultParams: {
      scale: 1,
      bodyLength: 3.8,
      bodyWidth: 1.1,
      ringCount: 1,
      ringRadius: 0.9,
      coreType: 'spherical',
      coreIntensity: 1.1,
      materialFinish: 'pearl_white',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: false,
      pulseAnimation: true
    }
  },
  {
    id: 'item-pers-scientist-elena',
    categoryId: 'personnages',
    subCategoryId: 'pers_scientifiques',
    name: 'Dr. Elena Sorel // Physicienne Quantique',
    nameEn: 'Dr. Elena Sorel // Quantum Physicist',
    modelCode: 'PERS-SCI-04',
    statusTag: 'ARCHONTE SCIENTIFIQUE',
    year: '2126',
    shortDesc: 'Théoricienne des singularités gravitationnelles en robe technique asymétrique blanche, implant oculaire clinique bleu Certified.',
    shortDescEn: 'Gravitational singularity theorist in asymmetric technical white robes and clinical blue neural eye implant.',
    technicalGrammar: {
      monocoque: 'Tunique drapée thermoformée en microfibres de céramique blanche.',
      levitation: 'Pad holographique palmaire en flottaison constante à 10 cm de la main gauche.',
      biomimicry: 'Élégance anatomique fluide avec posture droite et équilibrée.',
      energyCore: 'Pendentif d’authentification quantique émettant une pulsation verte (#7C3AED).',
      interface: 'Lentille de contact électronique médicale projetant les tenseurs d’espace-temps.'
    },
    dimensions: { length: '0.42 m', width: '0.52 m', height: '1.76 m', mass: '58 kg' },
    materials: ['Microfibres Céramiques Blanches', 'Titane Médical', 'Polymère Translucide'],
    certHash: 'SHA256:d41d8cd98f00b204e9800998ecf8427e1b5b4e7c8d9e0f1a2b3c4d5e6f7a8b9c',
    sculptArchetype: 'character_scientist',
    defaultParams: {
      scale: 1,
      bodyLength: 3.6,
      bodyWidth: 1.0,
      ringCount: 1,
      ringRadius: 0.8,
      coreType: 'crystalline',
      coreIntensity: 1.3,
      materialFinish: 'pearl_white',
      energyColor: 'success_purple',
      wireframe: false,
      levitationAnimation: false,
      pulseAnimation: true
    }
  },
  {
    id: 'item-pers-diplomat-tarek',
    categoryId: 'personnages',
    subCategoryId: 'pers_diplomates',
    name: 'Émissaire Tarek Al-Amin // Fédération 2126',
    nameEn: 'Emissary Tarek Al-Amin // 2126 Federation',
    modelCode: 'PERS-DIP-02',
    statusTag: 'MÉDIATEUR // 0.00% ZERO-FEE',
    year: '2126',
    shortDesc: 'Négociateur de paix inter-colonies en habit cérémoniel monobloc blanc et anneau d’autorité torique flottant.',
    shortDescEn: 'Inter-colony peace mediator in ceremonial white monobloc attire with a floating toroidal authority seal.',
    technicalGrammar: {
      monocoque: 'Manteau sculptural continu à col cheminée rigide sans coutures.',
      levitation: 'Sceau officiel de la Fédération en lévitation stable au niveau du torse.',
      biomimicry: 'Proportions géométriques harmonieuses calculées selon le nombre d’or.',
      energyCore: 'Anneau pectoral d’intégrité diplomatique pulsant en bleu roi (#2563EB).',
      interface: 'Transducteur auriculaire affleurant en titane mat pour traduction simultanée.'
    },
    dimensions: { length: '0.48 m', width: '0.58 m', height: '1.86 m', mass: '72 kg' },
    materials: ['Tissu Composite Organique Blanc', 'Titane Brossé', 'Orbe Supraconducteur'],
    certHash: 'SHA256:6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b',
    sculptArchetype: 'character_diplomat',
    defaultParams: {
      scale: 1,
      bodyLength: 3.9,
      bodyWidth: 1.15,
      ringCount: 2,
      ringRadius: 0.95,
      coreType: 'toroidal',
      coreIntensity: 1.2,
      materialFinish: 'pearl_white',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: false,
      pulseAnimation: true
    }
  },
  {
    id: 'item-pers-android-chronos',
    categoryId: 'personnages',
    subCategoryId: 'pers_citoyens',
    name: 'Androïde Synthétique Chronos-9',
    nameEn: 'Chronos-9 Synthetic Android',
    modelCode: 'SYNTH-C9-CIVIC',
    statusTag: 'CERTIFIÉ // CONFORME',
    year: '2126',
    shortDesc: 'Entité cybernétique civile au châssis blanc perle sans traits agressifs, cœur énergétique vert succès régulé.',
    shortDescEn: 'Civic synthetic entity with a smooth pearl-white facial mask, regulated success purple energy core.',
    technicalGrammar: {
      monocoque: 'Enveloppe corporelle monobloc en élastomère de silice blanche polie miroir.',
      levitation: 'Marche assistée par micro-compensateurs de gravité dans les chevilles.',
      biomimicry: 'Masque facial lisse sans bouche, yeux sous fente optique à balayage doux.',
      energyCore: 'Chambre de fusion froide visible au centre du thorax.',
      interface: 'Canaux de diagnostic lumineux affleurants sur les tempes et la nuque.'
    },
    dimensions: { length: '0.44 m', width: '0.54 m', height: '1.80 m', mass: '88 kg' },
    materials: ['Silice Blanche Miroir', 'Alliage Titane-Magnésium', 'Polymère Translucide'],
    certHash: 'SHA256:d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35',
    sculptArchetype: 'character_android',
    defaultParams: {
      scale: 1,
      bodyLength: 3.7,
      bodyWidth: 1.05,
      ringCount: 1,
      ringRadius: 0.85,
      coreType: 'spherical',
      coreIntensity: 1.4,
      materialFinish: 'pearl_white',
      energyColor: 'success_purple',
      wireframe: false,
      levitationAnimation: false,
      pulseAnimation: true
    }
  },

  // --- ANIMAUX : FÉLINS & PRÉDATEURS ---
  {
    id: 'item-anim-panthera-silica',
    categoryId: 'animaux',
    subCategoryId: 'anim_felins',
    name: 'Panthère Bio-Optique Silica',
    nameEn: 'Silica Bio-Optical Panther',
    modelCode: 'BIO-FELIS-01',
    statusTag: 'FAUNE SYNTHÉTIQUE // 2126',
    year: '2126',
    shortDesc: 'Félin de surveillance à derme lisse en fibres optiques grises titane, squelette articulé souple et yeux lentilles bleu roi.',
    shortDescEn: 'Surveillance feline with a smooth titanium optical-fiber coat, flexible frame, and royal blue lens eyes.',
    technicalGrammar: {
      monocoque: 'Carénage dorsal souple articulé sans vis, absorbant tout choc acoustique.',
      levitation: 'Coussinets magnétiques répulsifs permettant des déplacements sans aucun bruit de pas.',
      biomimicry: 'Morphologie de la panthère des neiges adaptée au franchissement d’obstacles sans frottement.',
      energyCore: 'Ligne d’énergie rachidienne pulsant en bleu roi (#2563EB) le long de la colonne.',
      interface: 'Double lentille optique frontale à zoom micrométrique et vision thermique.'
    },
    dimensions: { length: '1.75 m', width: '0.48 m', height: '0.72 m', mass: '52 kg' },
    materials: ['Fibres Optiques Tressées Grises', 'Titane Souple', 'Lentilles Quartz'],
    certHash: 'SHA256:4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce',
    sculptArchetype: 'creature_feline',
    defaultParams: {
      scale: 1,
      bodyLength: 3.6,
      bodyWidth: 1.2,
      ringCount: 1,
      ringRadius: 1.1,
      coreType: 'cylindrical',
      coreIntensity: 1.1,
      materialFinish: 'titanium_brushed',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },
  {
    id: 'item-anim-cheetah-supercond',
    categoryId: 'animaux',
    subCategoryId: 'anim_felins',
    name: 'Guépard Supraconducteur Stratos',
    nameEn: 'Stratos Superconducting Cheetah',
    modelCode: 'BIO-ACINON-9',
    statusTag: 'EXPÉRIMENTAL // CERTIFIÉ',
    year: '2125',
    shortDesc: 'Prédateur de plaine à squelette fluide ultra-léger capable de pointes à 180 km/h par lévitation rasante.',
    shortDescEn: 'Plains runner with an ultralight fluid frame achieving 180 km/h through surface skimming levitation.',
    technicalGrammar: {
      monocoque: 'Cage thoracique moulée monobloc en composite blanc pur (#FFFFFF).',
      levitation: 'Quatre stabilisateurs magnétiques terminaux remplaçant les griffes.',
      biomimicry: 'Colonne vertébrale à flexion dynamique inspirée du guépard africain.',
      energyCore: 'Microréacteur ventral logé dans le creux sous-sternal.',
      interface: 'Capteurs d’humidité et de turbulence d’air intégrés aux vibrisses polymères.'
    },
    dimensions: { length: '1.90 m', width: '0.42 m', height: '0.82 m', mass: '46 kg' },
    materials: ['Blanc Perle Composite', 'Fibres Carbone Pâles', 'Plaques Supraconductrices'],
    certHash: 'SHA256:4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
    sculptArchetype: 'creature_feline',
    defaultParams: {
      scale: 1,
      bodyLength: 4.0,
      bodyWidth: 1.05,
      ringCount: 2,
      ringRadius: 1.0,
      coreType: 'spherical',
      coreIntensity: 1.3,
      materialFinish: 'pearl_white',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },

  // --- ANIMAUX : FAUNE MARINE & ABYSSALE ---
  {
    id: 'item-anim-manta-aether',
    categoryId: 'animaux',
    subCategoryId: 'anim_marins',
    name: 'Raie Manta Lévitante Aether',
    nameEn: 'Aether Levitating Manta Ray',
    modelCode: 'BIO-BATOID-A',
    statusTag: 'FAUNE SYNTHÉTIQUE // 2126',
    year: '2126',
    shortDesc: 'Créature majestueuse aux ailes monocoques évasées glissant silencieusement dans les courants atmosphériques grâce à un cœur émeraude.',
    shortDescEn: 'Majestic creature with flaring monocoque wings gliding silently through atmospheric currents via an purple core.',
    technicalGrammar: {
      monocoque: 'Envergure d’un seul tenant en polymère translucide blanc nacré sans aucune jointure.',
      levitation: 'Ondulation des extrémités alaires créant une onde de sustentation électromagnétique.',
      biomimicry: 'Reproduction exacte de l’ondulation pélagique de la raie Manta birostris.',
      energyCore: 'Sphère ventrale vert émeraude (#7C3AED) visible par transparence.',
      interface: 'Sillon dorsal recevant les liaisons télémétriques de guidage écologique.'
    },
    dimensions: { length: '3.4 m', width: '5.2 m', height: '0.65 m', mass: '110 kg' },
    materials: ['Polymère Nacre Translucide', 'Titane Micro-Perforé', 'Cristal Résonant Vert'],
    certHash: 'SHA256:ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d',
    sculptArchetype: 'creature_manta',
    defaultParams: {
      scale: 1,
      bodyLength: 3.5,
      bodyWidth: 4.8,
      ringCount: 2,
      ringRadius: 1.6,
      coreType: 'spherical',
      coreIntensity: 1.4,
      materialFinish: 'pearl_white',
      energyColor: 'success_purple',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },
  {
    id: 'item-anim-squid-photon',
    categoryId: 'animaux',
    subCategoryId: 'anim_marins',
    name: 'Calmar Photonique Abyssal Nautilus-X',
    nameEn: 'Nautilus-X Abyssal Photonic Squid',
    modelCode: 'BIO-CEPH-NX',
    statusTag: 'OFFICIEL // CERTIFIÉ',
    year: '2126',
    shortDesc: 'Créature céphalopode synthétique à corps hydrodynamique blanc perle, tentacules en fibres luminescentes et œil optique profond.',
    shortDescEn: 'Synthetic cephalopod creature with a pearl-white hydrodynamic mantle, luminescent fiber tentacles, and a deep lens eye.',
    technicalGrammar: {
      monocoque: 'Manteau monobloc moulé en goutte d’eau allongée avec écope de propulsion magnétohydrodynamique.',
      levitation: 'Siphon arrière pulsant une poussée ionique sans pièces mécaniques rotatives.',
      biomimicry: 'Tentacules effilées en polymère conducteur guidant le flux énergétique.',
      energyCore: 'Réacteur toroïdal ultraviolet (#8B5CF6) pulsant au rythme de la nage.',
      interface: 'Lentille optique frontale circulaire en verre noir obsidienne.'
    },
    dimensions: { length: '2.8 m', width: '0.85 m', height: '0.85 m', mass: '65 kg' },
    materials: ['Silicone Médical Blanc', 'Fibres Optiques Souples', 'Noyau Plasma Ultraviolet'],
    certHash: 'SHA256:078e474581f4405230ffea5750d4f1315fcb2eb6f7df3b1e5ecfaad9fc3f9e9a',
    sculptArchetype: 'creature_cephalopod',
    defaultParams: {
      scale: 1,
      bodyLength: 3.8,
      bodyWidth: 1.2,
      ringCount: 2,
      ringRadius: 1.2,
      coreType: 'toroidal',
      coreIntensity: 1.3,
      materialFinish: 'pearl_white',
      energyColor: 'ultraviolet',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },

  // --- ANIMAUX : OISEAUX SQUELETTE TITANE ---
  {
    id: 'item-anim-falcon-titanium',
    categoryId: 'animaux',
    subCategoryId: 'anim_oiseaux',
    name: 'Faucon Pèlerin à Squelette Titane',
    nameEn: 'Titanium-Frame Peregrine Falcon',
    modelCode: 'BIO-AVIS-07',
    statusTag: 'CERTIFIÉ // AÉROSPATIAL',
    year: '2126',
    shortDesc: 'Rapace aux ailes en lames de polymère translucide, squelette en titane aérospatial visible et œil optique bleu Certified.',
    shortDescEn: 'Raptor with translucent polymer wing vanes, visible aerospace titanium skeleton, and royal blue lens eye.',
    technicalGrammar: {
      monocoque: 'Carène thoracique aérodynamique continue en goutte d’eau inversée.',
      levitation: 'Anneau de poussée magnétique sous le bréchet permettant le piqué à 400 km/h.',
      biomimicry: 'Profil alaire du faucon pèlerin avec bord d’attaque auto-adaptatif.',
      energyCore: 'Chambre de puissance miniature au centre du bréchet à halo bleu roi (#2563EB).',
      interface: 'Optique frontale à télémétrie laser pour acquisition de cibles écologiques.'
    },
    dimensions: { length: '0.62 m', width: '1.25 m', height: '0.34 m', mass: '1.8 kg' },
    materials: ['Titane Aérospatial Micro-Poli', 'Lames Polymère Translucide', 'Lentille Saphir'],
    certHash: 'SHA256:ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb',
    sculptArchetype: 'creature_avian',
    defaultParams: {
      scale: 1,
      bodyLength: 2.8,
      bodyWidth: 3.2,
      ringCount: 1,
      ringRadius: 1.0,
      coreType: 'spherical',
      coreIntensity: 1.2,
      materialFinish: 'titanium_brushed',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },

  // --- PAYSAGES : MÉGALITHES & TOURS MONOCOQUES ---
  {
    id: 'item-arch-spire-2126',
    categoryId: 'paysages',
    subCategoryId: 'pays_megalithes',
    name: 'Spire Monolithique Supraconductrice',
    nameEn: 'Superconducting Monolithic Spire',
    modelCode: 'ARCH-SPIRE-ALPHA',
    statusTag: 'INFRASTRUCTURE // OFFICIELLE',
    year: '2126',
    shortDesc: 'Obélisque urbain blanc de 850 mètres flottant à 25 mètres du sol au-dessus d’une embase magnétique circulaire sans piliers.',
    shortDescEn: '850-meter white urban obelisk floating 25 meters above ground over a circular magnetic base without pillars.',
    technicalGrammar: {
      monocoque: 'Façade monolithique continue en céramique blanche réflective sans fenêtres apparentes classiques.',
      levitation: 'Socle en sustentation électrodynamique permanente au-dessus du cratère urbain.',
      biomimicry: 'Lignes effilées en courbe de traction inspirées des tiges végétales géantes.',
      energyCore: 'Colonne de plasma axial interne visible à travers des découpes elliptiques en retrait.',
      interface: 'Faisceau d’alignement céleste bleu roi (#2563EB) projeté au sommet.'
    },
    dimensions: { length: '65 m', width: '65 m', height: '850 m', mass: '420 000 t' },
    materials: ['Céramique Blanche Réflective', 'Bobines Supraconductrices Géantes', 'Verre Fumé'],
    certHash: 'SHA256:5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    sculptArchetype: 'arch_monolith_tower',
    defaultParams: {
      scale: 1,
      bodyLength: 5.2,
      bodyWidth: 1.4,
      ringCount: 3,
      ringRadius: 1.8,
      coreType: 'cylindrical',
      coreIntensity: 1.5,
      materialFinish: 'pearl_white',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },

  // --- PAYSAGES : INFRASTRUCTURES SPATIALES ---
  {
    id: 'item-arch-station-torus',
    categoryId: 'paysages',
    subCategoryId: 'pays_spatial',
    name: 'Station Orbitale Torique Elysium-2126',
    nameEn: 'Elysium-2126 Toroidal Orbital Station',
    modelCode: 'ARCH-TORUS-ORBIT',
    statusTag: 'OFFICIEL // CERTIFIÉ',
    year: '2126',
    shortDesc: 'Station spatiale en anneau parfait blanc perle à gravité artificielle, reliée à un axe central par champs de force sans câbles.',
    shortDescEn: 'Flawless pearl-white ring orbital station with artificial gravity, linked to a central axis by wireless force fields.',
    technicalGrammar: {
      monocoque: 'Tore d’habitat géant monobloc moulé sans jointures de dilatation mécanique externe.',
      levitation: 'Flotte en orbite géosynchrone stable sans propulseurs à combustion chimique.',
      biomimicry: 'Architecture circulaire inspirée de la division cellulaire et des anneaux planétaires.',
      energyCore: 'Puits d’énergie central fusionnelle à pulsation ultraviolette et vert Certified (#7C3AED).',
      interface: 'Baies d’amarrage magnétiques guidées par balises lumineuses bleu roi (#2563EB).'
    },
    dimensions: { length: '2 400 m', width: '2 400 m', height: '320 m', mass: '12 800 000 t' },
    materials: ['Composite Blanc Perle Réfléchissant', 'Titane Spatial', 'Polymères Antiradiations'],
    certHash: 'SHA256:2c6ee297aebd7af015fed00aa9748d9783c1b4c6fc075f42c3824f23ab3f7a9f',
    sculptArchetype: 'arch_torus_station',
    defaultParams: {
      scale: 1,
      bodyLength: 4.0,
      bodyWidth: 4.0,
      ringCount: 3,
      ringRadius: 2.2,
      coreType: 'spherical',
      coreIntensity: 1.6,
      materialFinish: 'pearl_white',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  },

  // --- PAYSAGES : DÔMES BIO-ÉCOLOGIQUES ---
  {
    id: 'item-arch-biodome-zenith',
    categoryId: 'paysages',
    subCategoryId: 'pays_domes',
    name: 'Dôme Biosphère Zénith 2126',
    nameEn: 'Zenith 2126 Biosphere Dome',
    modelCode: 'ARCH-DOME-BIO',
    statusTag: 'SANCTUAIRE ÉCOLOGIQUE',
    year: '2126',
    shortDesc: 'Enceinte géodésique fluide en verre fumé et membrures de titane blanc abritant la flore régénérée de la planète.',
    shortDescEn: 'Fluid geodesic enclosure in smoked glass and white titanium ribs housing regenerated planetary flora.',
    technicalGrammar: {
      monocoque: 'Voûte parabolique autoporteuse sans poteaux intérieurs, d’un blanc éclatant (#FFFFFF).',
      levitation: 'Couronne périphérique sur coussin d’air électrostatique isolant des séismes.',
      biomimicry: 'Courbures inspirées de la coquille d’œuf d’oiseau et des coraux hermatypiques.',
      energyCore: 'Arbre central énergétique bioluminescent vert (#7C3AED) régulant la photosynthèse.',
      interface: 'Sas d’accès pneumatiques automatisés à filtration moléculaire continue.'
    },
    dimensions: { length: '320 m', width: '320 m', height: '110 m', mass: '85 000 t' },
    materials: ['Verre Fumé à Cristaux Liquides', 'Titane Anodisé Blanc', 'Membranes Élastomères'],
    certHash: 'SHA256:1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    sculptArchetype: 'arch_biodome',
    defaultParams: {
      scale: 1,
      bodyLength: 3.8,
      bodyWidth: 3.8,
      ringCount: 1,
      ringRadius: 1.9,
      coreType: 'crystalline',
      coreIntensity: 1.2,
      materialFinish: 'pearl_white',
      energyColor: 'success_purple',
      wireframe: false,
      levitationAnimation: false,
      pulseAnimation: true
    }
  },

  // --- PAYSAGES : RÉSEAUX & PYLÔNES ---
  {
    id: 'item-arch-pylon-relay',
    categoryId: 'paysages',
    subCategoryId: 'pays_reseaux',
    name: 'Pylône de Transfert Quantique Flux-Grid',
    nameEn: 'Flux-Grid Quantum Transfer Pylon',
    modelCode: 'ARCH-PYLON-09',
    statusTag: 'RÉSEAU ÉNERGIE // CERTIFIÉ',
    year: '2126',
    shortDesc: 'Relais d’énergie sans fil transmettant la puissance électrique aux véhicules lévitants par micro-ondes collimatées.',
    shortDescEn: 'Wireless energy relay transmitting electrical power to levitating craft via collimated microwaves.',
    technicalGrammar: {
      monocoque: 'Colonne tripode blanche épurée fusionnant en une tête de projection sphérique.',
      levitation: 'Tête émettrice en flottaison magnétique au sommet sans liaison rigide.',
      biomimicry: 'Structure inspirée des calices de fleurs et des étamines érigées.',
      energyCore: 'Orbe de plasma central bleu roi Certified (#2563EB) à flux constant.',
      interface: 'Anneau de synchronisation à balayage giratoire silencieux.'
    },
    dimensions: { length: '18 m', width: '18 m', height: '95 m', mass: '1 240 t' },
    materials: ['Composite Céramique Ultra-Pur', 'Alliage Supraconducteur', 'Orbe Borosilicaté'],
    certHash: 'SHA256:fedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321',
    sculptArchetype: 'arch_pylon_conduit',
    defaultParams: {
      scale: 1,
      bodyLength: 4.8,
      bodyWidth: 1.6,
      ringCount: 2,
      ringRadius: 1.3,
      coreType: 'spherical',
      coreIntensity: 1.4,
      materialFinish: 'titanium_brushed',
      energyColor: 'royal_blue',
      wireframe: false,
      levitationAnimation: true,
      pulseAnimation: true
    }
  }
];
