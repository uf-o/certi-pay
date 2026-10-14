import { WorldRoot } from '../worldsTaxonomyTypes.js';

export const ANCRAGE_ROOT: WorldRoot = {
  id: 'ancrage',
  number: '02',
  code: 'ANC',
  title: 'Ancrage',
  titleEn: 'Grounding & Reality Anchor',
  coreQuestion: 'Quelle est la relation entre ce monde et notre réalité ?',
  description: 'Filiation terrestre, uchronie, futurs prospectifs, mondes secondaires purs ou multivers interconnectés.',
  color: 'emerald',
  accentHex: '#059669',
  subCategories: [
    {
      id: 'anc-terrestres',
      code: '02.A',
      title: 'Mondes Terrestres & Historiques',
      titleEn: 'Earth-Based Worlds',
      families: [
        {
          id: 'terre-reelle',
          code: '02.A.01',
          title: 'Terre réelle',
          titleEn: 'Real Earth 2126',
          description: 'Géographie terrestre reconnaissable (continents, fleuves, capitales) sublimée par l’ingénierie Beyond 2126.',
          children: [
            {
              id: 'real-earth-futur',
              code: '02.A.01.a',
              title: 'Terre réelle futuriste',
              titleEn: 'Futuristic Real Earth',
              description: 'Métropoles terrestres existantes (Paris, Tokyo, New York, Le Caire, Dakar) sublimées en 2126.',
              elements: ['monuments historiques préservés', 'ports maglev', 'dômes côtiers anti-tempête', 'littoraux réaménagés'],
              rules: ['Reconnaissabilité géographique stricte', 'Intégration respectueuse du patrimoine', 'Sobriété nano-céramique'],
              masterPrompt: `Generate a geographically recognizable Earth environment in Certified Beyond 2126 visual language while preserving the chosen real-world location, climate, architecture and natural geography. Transform only the visual design language into a sophisticated futuristic interpretation without changing the world's fundamental geographic identity.`
            }
          ]
        },
        {
          id: 'terre-alternative',
          code: '02.A.02',
          title: 'Terre alternative (Uchronie)',
          titleEn: 'Alternate Earth / Divergent Timeline',
          description: 'Une bifurcation historique a redirigé le destin des peuples, des technologies et des frontières.',
          children: [
            {
              id: 'alternate-timeline',
              code: '02.A.02.a',
              title: 'Terre uchronique divergente',
              titleEn: 'Divergent Historical Alternate Earth',
              description: 'Sociétés ayant développé la technologie monocoque et l’anti-gravité des siècles plus tôt.',
              elements: ['frontières réinventées', 'monuments hybrides', 'langages visuels uchroniques', 'infrastructures historiques alternatives'],
              rules: ['Logique de cause à effet depuis le point de bascule', 'Technologies adaptées aux besoins de cette société', 'Esthétique Certified'],
              masterPrompt: `Generate an alternate Earth in Certified Beyond 2126 style where history diverged at a key historical point. Reconstruct the resulting geography, civilizations, architecture, infrastructure, technology and cultural landscapes consistently from that divergence. Every visible element must reflect the altered history.`
            }
          ]
        },
        {
          id: 'terre-cachee',
          code: '02.A.03',
          title: 'Terre cachée (Secret World)',
          titleEn: 'Hidden Earth / Concealed Civilization',
          description: 'La Terre actuelle abrite une civilisation clandestine avancée dissimulée par des boucliers optiques.',
          children: [
            {
              id: 'hidden-society',
              code: '02.A.03.a',
              title: 'Civilisation cachée sous bouclier',
              titleEn: 'Concealed Society under Cloak',
              description: 'Vallées invisibles aux satellites, réseaux souterrains secrets et cités marines camouflées.',
              elements: ['champs de camouflage optique', 'entrées secrètes dans les montagnes', 'cités sous-terraines', 'terminaux de stase'],
              rules: ['Double réalité : le monde ordinaire d’un côté, la civilisation 2126 de l’autre', 'Lumières de phase violettes'],
              masterPrompt: `Generate a contemporary Earth environment in Certified Beyond 2126 style containing a hidden civilization or reality unknown to ordinary humanity. Preserve recognizable Earth geography while embedding secret infrastructure, concealed societies, portals, underground systems or advanced technology.`
            }
          ]
        }
      ]
    },
    {
      id: 'anc-futurs',
      code: '02.B',
      title: 'Futurs Terrestres Spéculatifs',
      titleEn: 'Speculative Earth Futures',
      families: [
        {
          id: 'futur-scientifique',
          code: '02.B.01',
          title: 'Futur scientifique',
          titleEn: 'Scientifically Plausible Future',
          description: 'Extrapolation rigoureuse des technologies actuelles : fusion nucléaire, écologie régénérative, exploration martienne.',
          children: [
            {
              id: 'future-scientific',
              code: '02.B.01.a',
              title: 'Extrapolation technologique réaliste',
              titleEn: 'Rigorous Scientific Extrapolation',
              description: 'La Terre en 2126 avec des technologies plausibles et des solutions environnementales concrètes.',
              elements: ['réacteurs de fusion tokamak', 'champs solaires orbitaux', 'villes dépolluées', 'navettes sub-orbitales'],
              rules: ['Respect des limitations physiques', 'Urbanisme durable monocoque', 'Énergie propre royal-blue'],
              masterPrompt: `Generate a scientifically plausible future Earth in Certified Beyond 2126 style. Extrapolate current scientific and technological development, constructing realistic infrastructure, cities, transportation, energy systems, ecological adaptation and human habitats.`
            }
          ]
        },
        {
          id: 'cyber-earth',
          code: '02.B.02',
          title: 'Cyber-Earth',
          titleEn: 'Cyber-Earth / Networked Planet',
          description: 'Terre entièrement maillée par l’intelligence artificielle, les réseaux neuronaux et la réalité mixte omniprésente.',
          children: [
            {
              id: 'cyber-networked-earth',
              code: '02.B.02.a',
              title: 'Terre maillée par l’IA',
              titleEn: 'AI-Governed Networked Earth',
              description: 'Tours de calcul immaculées, interfaces holographiques et flux de données guidant la société en temps réel.',
              elements: ['nœuds de supercalculateurs', 'drones autonomes de régulation', 'interfaces optiques discrètes'],
              rules: ['Zéro saleté ni néons clignotants : clarté chirurgicale', 'Architecture verticale blanche et graphite'],
              masterPrompt: `Generate a future Earth dominated by cybernetic infrastructure, neural interfaces, artificial intelligence and networked civilization in the Certified Beyond 2126 aesthetic.`
            }
          ]
        },
        {
          id: 'earth-solarpunk',
          code: '02.B.03',
          title: 'Earth Solarpunk',
          titleEn: 'Earth Solarpunk Regenerated',
          description: 'La planète réparée : symbiose entre technologies propres, fermes verticales intégrées et cités blanches.',
          children: [
            {
              id: 'solarpunk-earth-regen',
              code: '02.B.03.a',
              title: 'Terre régénérée & Cités solaires',
              titleEn: 'Regenerated Earth & Solar Citadels',
              description: 'Les métropoles absorbent le CO2, restaurent les forêts et produisent 100% de leur énergie par le soleil et le vent.',
              elements: ['façades photovoltaïques blanches', 'parcs suspendus', 'cours d’eau réhabilités', 'aérogénérateurs biomimétiques'],
              rules: ['Émission zéro absolue', 'Biophilie et lignes aérodynamiques pures', 'Lumière naturelle omniprésente'],
              masterPrompt: `Generate a regenerated Earth where civilization operates through renewable energy, ecological restoration, biomimetic architecture and distributed sustainable infrastructure, interpreted through Certified Beyond 2126 design language.`
            }
          ]
        },
        {
          id: 'post-human-earth',
          code: '02.B.04',
          title: 'Post-human Earth',
          titleEn: 'Post-Human Earth',
          description: 'L’humanité a évolué au-delà de la biologie : corps synthétiques, transferts de conscience et sanctuaires de pensée pure.',
          children: [
            {
              id: 'posthuman-transcendence',
              code: '02.B.04.a',
              title: 'Sanctuaire de l’humanité synthétique',
              titleEn: 'Synthetic Transhuman Sanctuary',
              description: 'Paysages conçus pour des êtres libérés des contingences matérielles élémentaires.',
              elements: ['temples de mémoire numérique', 'sculptures quantiques', 'espaces sans escaliers', 'colonnes de stase'],
              rules: ['Proportions architecturales transcendant les besoins corporels', 'Pulsations violettes et bleu roi dans la céramique'],
              masterPrompt: `Generate a post-human Earth where biological humanity has evolved or transformed through augmentation, artificial intelligence, synthetic bodies, consciousness transfer and advanced biotechnology. Construct the environment according to the resulting civilization rather than present-day human assumptions.`
            }
          ]
        }
      ]
    },
    {
      id: 'anc-secondaires',
      code: '02.C',
      title: 'Mondes Secondaires & Originaux',
      titleEn: 'Secondary Original Worlds',
      families: [
        {
          id: 'monde-liminaire',
          code: '02.C.01',
          title: 'Monde liminaire',
          titleEn: 'Liminal Secondary World',
          description: 'Univers indépendant mais conservant des repères humains universels (arbres, fleuves, gravité familière).',
          children: [
            {
              id: 'liminal-independent',
              code: '02.C.01.a',
              title: 'Univers secondaire familier',
              titleEn: 'Independent Human-Scale World',
              description: 'Aucune dépendance historique avec la Terre, mais des concepts spatiaux immédiatement lisibles.',
              elements: ['villages monocoques fluides', 'forêts claires', 'rivières navigables', 'places publiques épurées'],
              rules: ['Lisibilité spatiale immédiate', 'Formes accueillantes', 'Énergie douce intégrée dans le sol'],
              masterPrompt: `Generate a completely independent secondary universe in Certified Beyond 2126 visual language that contains familiar human-scale concepts but no direct dependence on Earth's geography or history.`
            }
          ]
        },
        {
          id: 'monde-secondaire-pur',
          code: '02.C.02',
          title: 'Monde secondaire pur (Ex Nihilo)',
          titleEn: 'Pure Secondary World (First Principles)',
          description: 'Création intégrale à partir de lois fondamentales neuves : biochimie, constellations, histoire et philosophie propres.',
          children: [
            {
              id: 'pure-ex-nihilo',
              code: '02.C.02.a',
              title: 'Cosmos créé ex nihilo',
              titleEn: 'Ex Nihilo Universal Architecture',
              description: 'Tout est inventé depuis les règles fondamentales : géologie, flore alien élégante et civilisation inédite.',
              elements: ['constellations inconnues', 'végétation argentée biomorphe', 'société sans monnaie', 'minéraux résonants'],
              rules: ['Aucune référence terrestre inconsciente', 'Application rigoureuse de la grammaire Beyond 2126', 'Écosystème auto-cohérent'],
              masterPrompt: `Generate a fully original secondary world from first principles. Invent its geography, celestial system, climate, biology, civilizations, architecture, history and environmental logic. Nothing should implicitly depend on Earth. Use Certified Beyond 2126 as the visual design language rather than as the world's historical origin.`
            }
          ]
        },
        {
          id: 'monde-mythologique',
          code: '02.C.03',
          title: 'Monde mythologique',
          titleEn: 'Mythological Cosmos Reimagined',
          description: 'Réalité façonnée par les archétypes divins, les royaumes sacrés et la cosmogonie mythologique réinterprétée en 2126.',
          children: [
            {
              id: 'mythological-realms',
              code: '02.C.03.a',
              title: 'Royaume divin & mortel réinventé',
              titleEn: 'Sacred Mythic Topography',
              description: 'Monts de l’Olympe ou d’Asgard réinterprétés sous forme d’arcologies de lumière blanche et titanium pur.',
              elements: ['montagnes sacrées', 'temples monumentaux épurés', 'portails célestes', 'fontaines d’immortalité'],
              rules: ['Majesté et échelle solennelle', 'Colonnes fluides monocoques', 'Auras divines dorées et royales bleues'],
              masterPrompt: `Generate a complete mythological world in Certified Beyond 2126 style. Construct divine realms, mortal territories, sacred geography, supernatural environments, monuments and civilizations around the selected mythology.`
            }
          ]
        }
      ]
    },
    {
      id: 'anc-passerelles',
      code: '02.D',
      title: 'Mondes-Passerelles & Liaisons',
      titleEn: 'Gateway & Connected Worlds',
      families: [
        {
          id: 'monde-portail',
          code: '02.D.01',
          title: 'Monde à portail',
          titleEn: 'Persistent Portal-Linked World',
          description: 'Un monde secondaire relié à la Terre par un passage permanent avec échanges de voyageurs et de ressources.',
          children: [
            {
              id: 'portal-transition',
              code: '02.D.01.a',
              title: 'Gare-portail inter-mondes',
              titleEn: 'Inter-World Portal Terminal',
              description: 'Deux climats et architectures se faisant face à travers un anneau de stase dimensionnelle.',
              elements: ['anneau de portail colossal', 'sas de pression différentielle', 'douanes quantiques', 'gare de passagers'],
              rules: ['La vue à travers l’arche montre l’autre monde', 'Effets d’ondulation spatiale violette sur le seuil'],
              masterPrompt: `Generate a world connected to Earth through a persistent portal. Construct both sides of the transition and make the portal's spatial, environmental and narrative consequences visible.`
            }
          ]
        },
        {
          id: 'monde-isekai',
          code: '02.D.02',
          title: 'Isekai (Monde de transition)',
          titleEn: 'Isekai / Cross-Reality Transition',
          description: 'Un protagoniste issu de la Terre arrive dans un univers fantastique ou futuriste totalement étranger.',
          children: [
            {
              id: 'isekai-arrival',
              code: '02.D.02.a',
              title: 'Monde d’accueil de voyageurs',
              titleEn: 'Arrival World for Dimensional Voyagers',
              description: 'Monde doté de protocoles d’initiation pour les nouveaux arrivants découvrant ses lois.',
              elements: ['sanctuaires d’arrivée', 'registres de translation', 'zones d’entraînement biomorphique'],
              rules: ['Contraste fort entre repères de départ et univers de destination', 'Hospitalité architecturale'],
              masterPrompt: `Generate a complete secondary world reached by a human protagonist from Earth. Design the world as genuinely independent from Earth while preserving visible evidence of the transition between realities.`
            }
          ]
        },
        {
          id: 'monde-superpose',
          code: '02.D.03',
          title: 'Monde superposé (Coexistence spatiale)',
          titleEn: 'Superimposed Realities / Intersecting Planes',
          description: 'Deux réalités partagent le même espace physique sans se heurter, visibles selon le niveau de fréquence de l’observateur.',
          children: [
            {
              id: 'superimposed-frequency',
              code: '02.D.03.a',
              title: 'Plans superposés en phase',
              titleEn: 'Dual-Phase Intersecting Topography',
              description: 'Une ville terrestre ordinaire et une cité monocoque 2126 s’entremêlent comme des hologrammes tangibles.',
              elements: ['bâtiments fantômes imbriqués', 'interrupteurs de phase quantique', 'rues à double circulation'],
              rules: ['Translucidité contrôlée des structures selon la phase', 'Luminescence violette aux points d’intersection'],
              masterPrompt: `Generate two realities occupying the same physical space in Certified Beyond 2126 style. Allow their geography, architecture and inhabitants to overlap, intersect or become visible according to defined rules.`
            }
          ]
        },
        {
          id: 'reseau-mondes',
          code: '02.D.04',
          title: 'Réseau de mondes',
          titleEn: 'Network of Linked Worlds',
          description: 'Fédération de dizaines de planètes autonomes interconnectées par des voies de passage instantanées.',
          children: [
            {
              id: 'worlds-network-hub',
              code: '02.D.04.a',
              title: 'Carrefour cosmopolite des mondes',
              titleEn: 'Multiversal Hub Terminal',
              description: 'Un terminal spatial géant où chaque porte ouvre sur un monde aux lois et paysages uniques.',
              elements: ['hub central d’aiguillage', 'boulevards de transit', 'écrans de statut planétaires', 'docks de vaisseaux'],
              rules: ['Chaque porte respecte l’identité de son monde', 'Architecture unificatrice blanche immaculée'],
              masterPrompt: `Generate a connected network of multiple worlds linked through portals, dimensional gates, artificial wormholes or other traversal systems. Each world must retain its own identity while belonging to one navigable network.`
            }
          ]
        }
      ]
    },
    {
      id: 'anc-multivers',
      code: '02.E',
      title: 'Multivers & Lignes Temporelles',
      titleEn: 'Multiverse & Branching Timelines',
      families: [
        {
          id: 'univers-paralleles',
          code: '02.E.01',
          title: 'Univers parallèles',
          titleEn: 'Parallel Realities',
          description: 'Variations d’une même réalité mère explorant différentes résolutions philosophiques et scientifiques.',
          children: [
            {
              id: 'parallel-variants',
              code: '02.E.01.a',
              title: 'Variations quantiques d’une réalité',
              titleEn: 'Quantum Parallel Variants',
              description: 'Deux versions d’une même région montrant des choix d’urbanisme et d’énergie divergents.',
              elements: ['monuments miroirs divergents', 'variations chromatiques', 'chambres d’observation inter-univers'],
              rules: ['Continuité structurelle de base et divergence visible', 'Esthétique Beyond 2126 partagée'],
              masterPrompt: `Generate a multiverse containing alternate versions of the same foundational reality. Each universe must diverge according to a defined rule while remaining visually and structurally traceable to the shared origin.`
            }
          ]
        },
        {
          id: 'lignes-temporelles',
          code: '02.E.02',
          title: 'Lignes temporelles',
          titleEn: 'Branching Timelines',
          description: 'Arbre temporel où le passé, le présent et le futur bifurquent et peuvent être parcourus spatialement.',
          children: [
            {
              id: 'temporal-branches',
              code: '02.E.02.a',
              title: 'Paysages de branches temporelles',
              titleEn: 'Temporal Divergence Landscape',
              description: 'Territoire où différentes époques d’une même cité coexistent côte à côte le long d’une faille.',
              elements: ['failles chronologiques', 'strates temporelles exposées', 'ponts de stase historique'],
              rules: ['Stabilité physique des zones malgré les âges divergents', 'Auras chroniques violettes'],
              masterPrompt: `Generate a branching temporal world in which multiple timelines coexist. Represent temporal divergence spatially through different civilizations, environments, architecture and historical layers.`
            }
          ]
        },
        {
          id: 'dimensions-paralleles',
          code: '02.E.03',
          title: 'Dimensions parallèles',
          titleEn: 'Parallel Dimensions',
          description: 'Dimensions contiguës gouvernées par des lois physiques ou énergétiques distinctes.',
          children: [
            {
              id: 'dimensional-layers',
              code: '02.E.03.a',
              title: 'Couches dimensionnelles en résonance',
              titleEn: 'Resonant Dimensional Layers',
              description: 'Une dimension matérielle et une dimension d’énergie pure échangeant continuellement de l’information.',
              elements: ['piliers de résonance', 'interfaces de translation', 'champs de confinement'],
              rules: ['Perméabilité calibrée', 'Signaux bleu roi d’harmonisation'],
              masterPrompt: `Generate multiple dimensions governed by different physical or metaphysical rules while maintaining navigable relationships between them.`
            }
          ]
        },
        {
          id: 'multivers-infini',
          code: '02.E.04',
          title: 'Multivers infini',
          titleEn: 'Infinite Multiverse Tree',
          description: 'Architecture globale hiérarchisée capable d’accueillir une infinité de mondes navigables.',
          children: [
            {
              id: 'infinite-multiverse-map',
              code: '02.E.04.a',
              title: 'Arbre multiversel infini',
              titleEn: 'Infinite Multiversal Navigation Structure',
              description: 'Système de cartographie et de transit spatial entre d’infinies réalités cohérentes.',
              elements: ['axes de coordonnées multiverselles', 'terminaux mères', 'sphères de réalités suspendues'],
              rules: ['Hiérarchie de navigation rigoureuse plutôt que chaos visuel', 'Pureté immaculée des structures de contrôle'],
              masterPrompt: `Generate a scalable multiversal architecture capable of containing an arbitrary number of distinct universes, dimensions and timelines. Establish a navigational hierarchy rather than representing infinity as random visual complexity.`
            }
          ]
        }
      ]
    }
  ]
};
