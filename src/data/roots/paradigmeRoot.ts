import { WorldRoot } from '../worldsTaxonomyTypes.js';

export const PARADIGME_ROOT: WorldRoot = {
  id: 'paradigme',
  number: '03',
  code: 'PARA',
  title: 'Paradigme',
  titleEn: 'World Engine & Governing Laws',
  coreQuestion: 'Quelles lois causales gouvernent ce monde ?',
  description: 'Science dure, space opera, univers technologiques (cyber, nano, bio, solar), magie, divinité ou émergence systémique.',
  color: 'purple',
  accentHex: '#7C3AED',
  subCategories: [
    {
      id: 'para-science',
      code: '03.A',
      title: 'Science & Physique Spéculative',
      titleEn: 'Science & Speculative Physics',
      families: [
        {
          id: 'hard-science',
          code: '03.A.01',
          title: 'Hard Science (Physique stricte)',
          titleEn: 'Hard Science (Strict Physics)',
          description: 'Lois réelles respectées : thermodynamique, gravité newtonienne, radiateurs thermiques, propulsion par inertie.',
          children: [
            {
              id: 'hard-science-strict',
              code: '03.A.01.a',
              title: 'Ingénierie spatiale réaliste',
              titleEn: 'Rigorous Physical Engineering',
              description: 'Vaisseaux à sections rotatives pour simuler la gravité, radiateurs à gouttelettes d’étain et blindages de Whipple.',
              elements: ['sections rotatives centrifuges', 'panneaux radiateurs thermiques', 'réservoirs d’hydrogène', 'blindages cinétiques'],
              rules: ['Aucune magie anti-gravité', 'Conservation stricte de l’énergie', 'Élégance monocoque blanche habillant les contraintes réalistes'],
              masterPrompt: `Generate a scientifically constrained Certified Beyond 2126 world. Respect known physics, orbital mechanics, thermodynamics, gravity, atmospheric behavior, energy conservation and realistic material limitations.`
            }
          ]
        },
        {
          id: 'science-speculative',
          code: '03.A.02',
          title: 'Science spéculative',
          titleEn: 'Speculative Science & Breakthroughs',
          description: 'Basé sur une ou plusieurs découvertes physiques plausibles (matière noire, supraconductivité ambiante, gravité unifiée).',
          children: [
            {
              id: 'speculative-breakthrough',
              code: '03.A.02.a',
              title: 'Rupture technologique appliquée',
              titleEn: 'Applied Technological Breakthrough',
              description: 'Monde transformé par la maîtrise de la supraconductivité à température ambiante et la stase inertielle.',
              elements: ['générateurs de stase inertielle', 'réseaux de lévitation magnétique totale', 'conducteurs sans chaleur'],
              rules: ['Cohérence interne rigide à partir de la découverte', 'Design épuré sans dissipation de chaleur visible'],
              masterPrompt: `Generate a scientifically speculative world based on plausible breakthroughs in technology. Extend known science while maintaining internal consistency.`
            }
          ]
        },
        {
          id: 'space-opera',
          code: '03.A.03',
          title: 'Space Opera',
          titleEn: 'Space Opera & FTL Infrastructure',
          description: 'Vitesse supraluminique, gravité artificielle standardisée, téléportation et civilisations interstellaires souveraines.',
          children: [
            {
              id: 'space-opera-core',
              code: '03.A.03.a',
              title: 'Civilisation galactique FTL',
              titleEn: 'Interstellar Galactic FTL Civilization',
              description: 'Flottes de croiseurs blancs et stations de transit reliant des centaines de systèmes solaires habités.',
              elements: ['moteurs de distorsion supraluminique', 'portes de saut hyperspatial', 'croiseurs monocoques sculpturaux', 'ambassades stellaires'],
              rules: ['Technologie transparente pour l’utilisateur', 'Formes aérodynamiques pures', 'Signaux bleu roi et pourpre'],
              masterPrompt: `Generate a vast interstellar civilization where advanced technologies such as faster-than-light travel, artificial gravity and teleportation are accepted as functional infrastructure. Prioritize coherent world systems over scientific realism.`
            }
          ]
        },
        {
          id: 'post-science',
          code: '03.A.04',
          title: 'Post-science',
          titleEn: 'Post-Science & Clarkean Reality',
          description: 'Technologies ayant dépassé la compréhension humaine contemporaine : matière manipulée à l’échelle quantique pure.',
          children: [
            {
              id: 'post-science-clarke',
              code: '03.A.04.a',
              title: 'Technologie indiscernable de la magie',
              titleEn: 'Clarkean Hyper-Technology',
              description: 'Constructions qui se matérialisent spontanément et manipulation de l’espace-temps au doigt et à l’œil.',
              elements: ['monolithes réactifs', 'matière luminescente dense', 'champs de manipulation métaphysique'],
              rules: ['Élégance immaculée', 'Absence d’organes mécaniques apparents', 'Réponse instantanée à la volonté'],
              masterPrompt: `Generate a civilization whose technological capabilities have exceeded contemporary human scientific understanding. Make the advanced systems visually comprehensible while preserving their mysterious underlying principles.`
            }
          ]
        }
      ]
    },
    {
      id: 'para-tech',
      code: '03.B',
      title: 'Mondes Technologiques Punks & Utopiques',
      titleEn: 'Technological & Punk Worlds',
      families: [
        {
          id: 'cyberpunk',
          code: '03.B.01',
          title: 'Cyberpunk Haute Précision',
          titleEn: 'Cyberpunk (High-Precision Minimalist)',
          description: 'Réseaux neuronaux, stratification urbaine verticale, corps augmentés et mégastructures au lieu de néons chaotiques.',
          children: [
            {
              id: 'cyber-minimalism',
              code: '03.B.01.a',
              title: 'Cyber-cité épurée blanche & graphite',
              titleEn: 'Pristine Monocoque Cybercity',
              description: 'Cyberpunk clinique où les données coulent silencieusement dans les parois de nano-céramique.',
              elements: ['hologrammes discrets haute définition', 'prothèses biomimétiques polies', 'arcologies d’entreprises immaculées'],
              rules: ['Géométrie lumineuse pure bleu roi', 'Absence de crasse et de câbles pendants', 'Verticalité saisissante'],
              masterPrompt: `Generate a Cyberpunk world through the Certified Beyond 2126 design language: dense networked cities, augmented humans, AI systems, vertical infrastructure, underground economies and technologically stratified societies.`
            }
          ]
        },
        {
          id: 'steampunk',
          code: '03.B.02',
          title: 'Steampunk',
          titleEn: 'Steampunk Reimagined in 2126',
          description: 'Vapeur pressurisée, engrenages de précision et laiton réinterprétés à travers la pureté du design Beyond 2126.',
          children: [
            {
              id: 'steam-precision',
              code: '03.B.02.a',
              title: 'Ingénierie vapeur à haute pureté',
              titleEn: 'High-Purity Steam & Precision Mechanics',
              description: 'Conduits de vapeur sous vide, mécanismes horlogers polis comme des miroirs et coques aérodynamiques.',
              elements: ['soupapes de titane brossé', 'turbines silencieuses', 'verre fumé de pression', 'baromètres holographiques'],
              rules: ['Vapeur pure sans suie', 'Horlogerie de précision intégrée dans des coques blanches'],
              masterPrompt: `Generate a Steampunk world where mechanical engineering, steam power, pressure systems and analog machinery became the dominant technological paradigm, reinterpreted through Certified's fluid futuristic visual grammar.`
            }
          ]
        },
        {
          id: 'dieselpunk',
          code: '03.B.03',
          title: 'Dieselpunk',
          titleEn: 'Dieselpunk Futuristic Reinterpretation',
          description: 'Moteurs à combustion interne géants, carlingues profilées art-déco et acier sombre sublimés en lignes épurées.',
          children: [
            {
              id: 'diesel-streamline',
              code: '03.B.03.a',
              title: 'Streamline lourd & Aérodynamisme massif',
              titleEn: 'Massive Streamline & Locomotive Power',
              description: 'Locomotives et forteresses volantes aux formes aérodynamiques spectaculaires et coques continues.',
              elements: ['carlingues fuselées', 'turbocompresseurs carénés', 'halls monumentaux en graphite', 'vitrages panoramiques blindés'],
              rules: ['Lignes profilées continues de l’art-déco', 'Puissance brute canalisée sans pollution visible'],
              masterPrompt: `Generate a Dieselpunk world dominated by combustion engines, industrial machinery, heavy transportation and early-modern technological aesthetics transformed through Certified design language.`
            }
          ]
        },
        {
          id: 'atompunk',
          code: '03.B.04',
          title: 'Atompunk',
          titleEn: 'Atompunk / Nuclear Optimism',
          description: 'Énergie nucléaire compacte, formes rétrofuturistes en goutte d’eau et optimisme technologique radieux.',
          children: [
            {
              id: 'atom-retrofutur',
              code: '03.B.04.a',
              title: 'Utopie atomique en céramique',
              titleEn: 'Atomic Age Ceramic Utopia',
              description: 'Dômes géodésiques blancs, véhicules à fusion compacte et soucoupes de transport urbain profilées.',
              elements: ['réacteurs au thorium miniatures', 'dômes transparents', 'antennes à ailettes profilées', 'parcs solaires radiants'],
              rules: ['Optimisme formel des années 50 combiné au minimalisme Beyond 2126', 'Lignes courbes en goutte d’eau'],
              masterPrompt: `Generate an Atompunk world shaped by atomic energy, mid-century futurism, nuclear infrastructure and optimistic technological megaprojects interpreted through Certified Beyond 2126 aesthetics.`
            }
          ]
        },
        {
          id: 'biopunk',
          code: '03.B.05',
          title: 'Biopunk',
          titleEn: 'Biopunk & Living Infrastructure',
          description: 'Biotechnologie, génomique avancée, organes artificiels et infrastructures vivantes métaboliques.',
          children: [
            {
              id: 'bio-living-tech',
              code: '03.B.05.a',
              title: 'Cité métabolique vivante',
              titleEn: 'Living Engineered Metabolic Citadel',
              description: 'Bâtiments faits d’os synthétique blanc et de chitine polie qui respirent, cicatrisent et filtrent l’air.',
              elements: ['coques en kératine blanche', 'vaisseaux à métabolisme', 'veines de nutriments luminescentes', 'sas bio-membranaires'],
              rules: ['Architecture vivante qui s’autorépare', 'Biomimétisme absolu', 'Fluides bioluminescents bleus et cyans'],
              masterPrompt: `Generate a Biopunk civilization where biotechnology, genetic engineering, synthetic organisms and living infrastructure are the dominant technologies.`
            }
          ]
        },
        {
          id: 'solarpunk',
          code: '03.B.06',
          title: 'Solarpunk',
          titleEn: 'Solarpunk & Ecological Balance',
          description: 'Énergies renouvelables, intégration écologique parfaite, serres urbaines et architecture biomimétique régénératrice.',
          children: [
            {
              id: 'solar-symbiosis',
              code: '03.B.06.a',
              title: 'Utopie solarpunk régénérative',
              titleEn: 'Regenerative Solarpunk Ecology',
              description: 'Bâtiments solaires à double peau blanche, parcs publics sur les toits et éoliennes silencieuses en spirale.',
              elements: ['panneaux solaires opalescents', 'jardins hydroponiques en cascade', 'ruisseaux de filtration naturels', 'vélos magnétiques'],
              rules: ['Zéro déchet visible', 'Lumière dorée et ciels limpides', 'Formes inspirées des feuilles et fleurs'],
              masterPrompt: `Generate a Solarpunk civilization built around renewable energy, ecological integration, urban agriculture, distributed infrastructure and biomimetic architecture.`
            }
          ]
        },
        {
          id: 'nanopunk',
          code: '03.B.07',
          title: 'Nanopunk',
          titleEn: 'Nanopunk & Programmable Matter',
          description: 'Matière programmable, nano-robots d’assemblage moléculaire et surfaces s’adaptant en temps réel au besoin.',
          children: [
            {
              id: 'nano-fluid-world',
              code: '03.B.07.a',
              title: 'Monde de matière programmable',
              titleEn: 'Programmable Matter & Nano-Assemblers',
              description: 'Murs qui deviennent fenêtres, meubles naissant du plancher et routes qui s’aplanissent sous les roues.',
              elements: ['nano-brumes de construction', 'surfaces à mémoire de forme', 'assemblage moléculaire silencieux'],
              rules: ['Fluidité absolue des transitions', 'Finition nano-lisse sans joints', 'Impulsions bleues royales dans la masse'],
              masterPrompt: `Generate a Nanopunk world where programmable matter, nanomachines and molecular-scale manufacturing determine architecture, transportation, medicine and civilization.`
            }
          ]
        },
        {
          id: 'retrofuturisme',
          code: '03.B.08',
          title: 'Retrofuturisme',
          titleEn: 'Speculative Retrofuturism',
          description: 'Vision d’une époque passée sur l’an 2000 ou 2100 réinterprétée avec l’élégance pure de Beyond 2126.',
          children: [
            {
              id: 'retro-reimagined',
              code: '03.B.08.a',
              title: 'Futur d’antan réinventé',
              titleEn: 'Nostalgic High-Tech Futurism',
              description: 'Les rêves d’antan (monorails chromés, cités sous cloche, fusées fuselées) réalisés en nano-céramique.',
              elements: ['fusées d’atterrissage vertical', 'monorails profilés', 'antennes rétros en titane', 'mobiliers moulés'],
              rules: ['Élégance nostalgique purifiée de tout kitsch', 'Contrastes blanc immaculé et verre fumé'],
              masterPrompt: `Generate an alternate retrofuturist world based on historical speculative futures, imagining how that technological paradigm could have developed into an entire civilization.`
            }
          ]
        }
      ]
    },
    {
      id: 'para-magie',
      code: '03.C',
      title: 'Magie & Forces Surnaturelles',
      titleEn: 'Magic & Supernatural Systems',
      families: [
        {
          id: 'high-fantasy',
          code: '03.C.01',
          title: 'High Fantasy',
          titleEn: 'High Fantasy & Ambient Aether',
          description: 'La magie est une force universelle et visible influençant la géographie, l’architecture et les transports.',
          children: [
            {
              id: 'high-fantasy-aether',
              code: '03.C.01.a',
              title: 'Cités arcaniques blanches',
              titleEn: 'Aetherial Citadels & Leyline Power',
              description: 'Tours de cristal blanc en lévitation au-dessus de courants telluriques illuminés de mana bleu.',
              elements: ['fleuves de mana luminescents', 'cristaux de lévitation', 'flèches monocoques arcaniques', 'portails runiques'],
              rules: ['La magie s’intègre comme une technologie propre', 'Formes géométriques harmonieuses', 'Lumières bleues et argentées'],
              masterPrompt: `Generate a complete High Fantasy world in Certified Beyond 2126 visual language. Magic is a fundamental environmental force affecting geography, civilization, architecture, transportation, warfare, ecology and daily life.`
            }
          ]
        },
        {
          id: 'low-fantasy',
          code: '03.C.02',
          title: 'Low Fantasy',
          titleEn: 'Low Fantasy & Grounded Reality',
          description: 'Monde ancré, politique et physique, où la magie est rare, mystérieuse, cachée ou dangereuse.',
          children: [
            {
              id: 'low-fantasy-grounded',
              code: '03.C.02.a',
              title: 'Réalité matérielle & Mystère discret',
              titleEn: 'Grounded Material World with Veiled Sorcery',
              description: 'Villes fortifiées sobres en pierre et titane blanc, cours d’eau froids et sanctuaires secrets scellés.',
              elements: ['citadelles austères', 'falaises de granit', 'reliques rares sous cloche', 'cercles de pierre anciens'],
              rules: ['Primauté de l’économie et de la politique', 'Effets magiques discrets et impressionnants'],
              masterPrompt: `Generate a grounded world where magic is rare, hidden, dangerous or poorly understood. Civilization remains primarily political, economic and material.`
            }
          ]
        },
        {
          id: 'hard-magic',
          code: '03.C.03',
          title: 'Hard Magic',
          titleEn: 'Hard Magic (Rigid Rules & Costs)',
          description: 'Système magique aux règles strictes, coûts mesurables, équations d’énergie et limites scientifiques infranchissables.',
          children: [
            {
              id: 'hard-magic-system',
              code: '03.C.03.a',
              title: 'Ingénierie magique rationnelle',
              titleEn: 'Rational Magic Engineering',
              description: 'Laboratoires où le mana est calculé en joules, canalisé dans des circuits optiques et stocké en condensateurs.',
              elements: ['accumulateurs de mana', 'diagrammes géométriques de réfraction', 'instruments de mesure thaumaturgiques'],
              rules: ['Conservation stricte du potentiel magique', 'Circuits régulateurs bleu roi intégrés dans les sols'],
              masterPrompt: `Generate a world governed by a precisely defined magic system with explicit sources, rules, costs, limitations and observable consequences.`
            }
          ]
        },
        {
          id: 'soft-magic',
          code: '03.C.04',
          title: 'Soft Magic',
          titleEn: 'Soft Magic & Mythic Wonder',
          description: 'Forces surnaturelles poétiques et inexpliquées évoquant l’émerveillement, le destin et le mythe.',
          children: [
            {
              id: 'soft-magic-wonder',
              code: '03.C.04.a',
              title: 'Royaume de poésie magique',
              titleEn: 'Mythic Wonder & Unfathomable Wonders',
              description: 'Arbres qui chantent au passage du vent, brumes douces qui guérissent et rivières changeant de couleur au crépuscule.',
              elements: ['brumes argentées', 'arches naturelles miroitantes', 'sources chantantes', 'clairières de lumière'],
              rules: ['Priorité à l’atmosphère et au mystère', 'Lumières douces violettes et dorées'],
              masterPrompt: `Generate a mysterious magical world whose supernatural forces remain partially unexplained. Prioritize wonder, symbolism, atmosphere and ambiguity while maintaining environmental coherence.`
            }
          ]
        },
        {
          id: 'elemental-magic',
          code: '03.C.05',
          title: 'Magie élémentaire',
          titleEn: 'Elemental Forces (Fire, Water, Earth, Air)',
          description: 'L’environnement et l’architecture découlent de la maîtrise des éléments primordiaux de la nature.',
          children: [
            {
              id: 'elemental-domains',
              code: '03.C.05.a',
              title: 'Cités des quatre éléments purs',
              titleEn: 'Citadels of the Elemental Spheres',
              description: 'Dômes d’eau en lévitation, tours éoliennes sans friction, forges thermiques et terrasses telluriques.',
              elements: ['cascades sculptées dans l’air', 'geysers canalisés', 'sculptures de basalte fondu', 'vents porteurs'],
              rules: ['Chaque région exprime son élément dominant', 'Équilibre dynamique planétaire'],
              masterPrompt: `Generate a civilization and environment structured around elemental forces: fire, water, earth, air, ice and lightning. Geography and architecture must visibly emerge from those forces.`
            }
          ]
        },
        {
          id: 'cosmic-magic',
          code: '03.C.06',
          title: 'Magie cosmique',
          titleEn: 'Cosmic & Astrological Magic',
          description: 'Les étoiles, les alignements de pulsars, la gravité et le temps fournissent l’énergie thaumaturgique.',
          children: [
            {
              id: 'cosmic-starlight-power',
              code: '03.C.06.a',
              title: 'Temples stellaires de résonance',
              titleEn: 'Starlight Resonator Sanctuaries',
              description: 'Miroirs géants et flèches monocoques captant le rayonnement des constellations pour déplacer des montagnes.',
              elements: ['miroirs astronomiques de quartz', 'lentilles gravitationnelles', 'lumières violettes de stase', 'orbes stellaires'],
              rules: ['Influence directe du ciel nocturne sur les capacités', 'Auras violettes et indigo'],
              masterPrompt: `Generate a world where stars, gravity, dimensions, time, cosmic energy and celestial entities function as magical forces shaping geography and civilization.`
            }
          ]
        },
        {
          id: 'biological-magic',
          code: '03.C.07',
          title: 'Magie biologique',
          titleEn: 'Biomantic & Regenerative Magic',
          description: 'La magie s’exprime par la croissance cellulaire, la régénération végétale accélérée et la mutation harmonieuse.',
          children: [
            {
              id: 'biomantic-living-world',
              code: '03.C.07.a',
              title: 'Sanctuaire biomantique',
              titleEn: 'Biomantic Botanical Sanctum',
              description: 'Forêts où les arbres s’enroulent pour créer des maisons habitables en quelques secondes sous le chant des druides.',
              elements: ['végétaux à croissance instantanée', 'fleurs de lumière', 'cocons d’habitation', 'sève curative'],
              rules: ['Végétation docile et bienveillante', 'Matériaux organiques lisses et soyeux'],
              masterPrompt: `Generate a world where magical power manifests through biological growth, mutation, regeneration, transformation and living ecosystems.`
            }
          ]
        },
        {
          id: 'mental-magic',
          code: '03.C.08',
          title: 'Magie mentale / Psychisme',
          titleEn: 'Psionic & Mental Magic',
          description: 'La pensée, la mémoire collective et la télépathie modifient directement la structure matérielle de la réalité.',
          children: [
            {
              id: 'psionic-collective-mind',
              code: '03.C.08.a',
              title: 'Monde façonné par la pensée',
              titleEn: 'Thought-Sculpted Psionic Topography',
              description: 'Des monuments qui s’élèvent lorsque plusieurs esprits s’accordent et des routes qui s’ouvrent au désir.',
              elements: ['cristaux de résonance psionique', 'amphithéâtres de méditation collective', 'ondes de pensée visibles'],
              rules: ['Calme absolu de l’environnement', 'Champs de lumière bleus clairs et violets'],
              masterPrompt: `Generate a world where consciousness, memory, dreams, telepathy and perception influence physical reality.`
            }
          ]
        }
      ]
    },
    {
      id: 'para-divin',
      code: '03.D',
      title: 'Divin & Mythologique',
      titleEn: 'Divine & Mythological Realms',
      families: [
        {
          id: 'theocratie-cosmique',
          code: '03.D.01',
          title: 'Théocratie cosmique',
          titleEn: 'Cosmic Theocracy',
          description: 'Des entités divines tangibles gouvernent directement la géographie, le climat et les lois de la société.',
          children: [
            {
              id: 'divine-governance',
              code: '03.D.01.a',
              title: 'Cités sous décret divin',
              titleEn: 'Citadels under Direct Divine Mandate',
              description: 'Piliers de lumière géants descendant des cieux pour alimenter les cités et dicter les saisons.',
              elements: ['colonnes de grâce céleste', 'trônes architecturaux de titane blanc', 'fontaines d’énergie sacrée'],
              rules: ['Ordre et symétrie sacrée', 'Pureté immaculée des marbres et céramiques'],
              masterPrompt: `Generate a world where divine entities directly influence geography, civilization, politics, architecture and natural phenomena.`
            }
          ]
        },
        {
          id: 'monde-dieux',
          code: '03.D.02',
          title: 'Monde des dieux',
          titleEn: 'Gods’ Celestial Realm',
          description: 'Le royaume des immortels : paysages conçus pour des êtres cosmiques aux proportions démesurées.',
          children: [
            {
              id: 'pantheon-realm',
              code: '03.D.02.a',
              title: 'Demeure éternelle du panthéon',
              titleEn: 'Eternal Pantheon Plane',
              description: 'Montagnes d’albâtre pur, lacs d’or liquide froid et palais flottants dans des aurores boréales.',
              elements: ['palais de nuages denses', 'trônes de comètes', 'océans d’ambroisie'],
              rules: ['Échelle colossale écrasante', 'Lumière divine sans ombre'],
              masterPrompt: `Generate a complete divine realm inhabited primarily by gods, celestial beings and supernatural civilizations.`
            }
          ]
        },
        {
          id: 'guerre-divine',
          code: '03.D.03',
          title: 'Guerre divine',
          titleEn: 'Divine War Battlefield',
          description: 'Un monde marqué par les cicatrices d’un affrontement entre puissances divines colossales.',
          children: [
            {
              id: 'divine-battle-scars',
              code: '03.D.03.a',
              title: 'Cicatrices de titanomachie',
              titleEn: 'Titanomachy Craters & Holy Weapons',
              description: 'Épées divines de dix kilomètres plantées dans les déserts servant de tours d’habitation actuelles.',
              elements: ['armes titanesques fichées au sol', 'cratères de foudre divine', 'sanctuaires de réconciliation'],
              rules: ['Contraste saisissant entre violence sacrée passée et paix technologique renaissante'],
              masterPrompt: `Generate a world physically shaped by an ongoing conflict between divine powers. Geography, weather, architecture and civilizations must bear the consequences of the conflict.`
            }
          ]
        },
        {
          id: 'monde-spirituel',
          code: '03.D.04',
          title: 'Monde spirituel',
          titleEn: 'Spiritual Realm / Soul Plane',
          description: 'Le monde des âmes et de la mémoire : la géographie est composée des souvenirs et de la conscience.',
          children: [
            {
              id: 'spirit-memory-plane',
              code: '03.D.04.a',
              title: 'Plaines de mémoires éternelles',
              titleEn: 'Plains of Eternal Spirits & Memories',
              description: 'Forêts translucides où chaque feuille murmure un souvenir et rivières de lumière guidant les âmes.',
              elements: ['arbres d’âmes lumineuses', 'rivières de mémoire', 'ponts de silence', 'temples de repos'],
              rules: ['Atmosphère paisible et solennelle', 'Translucidité douce de tous les matériaux'],
              masterPrompt: `Generate a world where spiritual reality is the fundamental layer of existence and material environments emerge from consciousness, souls, memory and divine energy.`
            }
          ]
        }
      ]
    },
    {
      id: 'para-biologique',
      code: '03.E',
      title: 'Biologique & Organique',
      titleEn: 'Biological & Living World Systems',
      families: [
        {
          id: 'monde-vivant',
          code: '03.E.01',
          title: 'Monde vivant (Gaia consciente)',
          titleEn: 'Sentient World Organism',
          description: 'La planète elle-même est un organisme vivant doté de conscience, dont les continents sont les organes.',
          children: [
            {
              id: 'sentient-gaia',
              code: '03.E.01.a',
              title: 'Écosystème planétaire conscient',
              titleEn: 'Sentient Planetary Organism',
              description: 'Les marées sont des battements de cœur, les séismes des contractions musculaires et les vents un souffle bienveillant.',
              elements: ['reliefs organiques doux', 'océans lymphatiques purs', 'centres nerveux continentaux'],
              rules: ['La civilisation doit négocier avec la planète', 'Architecture respectueuse sans ancrage destructeur'],
              masterPrompt: `Generate a planetary environment where the world itself is a living organism. Geography, weather, architecture and ecosystems behave as parts of one biological body.`
            }
          ]
        },
        {
          id: 'monde-organique',
          code: '03.E.02',
          title: 'Monde organique',
          titleEn: 'Organic Grown Civilizations',
          description: 'Infrastructures entièrement issues de la biologie : ponts qui poussent, véhicules qui respirent, tours vivantes.',
          children: [
            {
              id: 'grown-infrastructure',
              code: '03.E.02.a',
              title: 'Civilisation cultivée & biologique',
              titleEn: 'Cultivated Botanical Infrastructure',
              description: 'Cités blanches cultivées à partir de graines synthétiques sous l’action d’enzymes régulateurs.',
              elements: ['maisons nées de graines', 'canaux de nutriments', 'fenêtres en cornée transparente'],
              rules: ['Absence d’angles vifs', 'Surfaces auto-nettoyantes', 'Lumière biologique intérieure'],
              masterPrompt: `Generate a civilization whose infrastructure is entirely or primarily biological. Buildings grow, transportation systems evolve, energy is metabolized and environments regenerate.`
            }
          ]
        },
        {
          id: 'monde-symbiotique',
          code: '03.E.03',
          title: 'Monde symbiotique',
          titleEn: 'Symbiotic Planetary Ecosystem',
          description: 'Civilisation et faune/flore vivent en interdépendance métabolique complète : tout déchet d’un être est ressource pour l’autre.',
          children: [
            {
              id: 'symbiotic-cycle',
              code: '03.E.03.a',
              title: 'Boucle symbiotique absolue',
              titleEn: 'Closed Symbiotic Planetary Cycle',
              description: 'Les cités purifient l’eau pour les récifs, qui en retour fournissent l’oxygène et les matériaux de construction.',
              elements: ['stations d’échange bio-chimique', 'canaux à double flux', 'bassins de régénération'],
              rules: ['Zéro pollution', 'Harmonie totale des formes technologiques et animales'],
              masterPrompt: `Generate a world where civilization and ecosystem form one mutually dependent biological system.`
            }
          ]
        },
        {
          id: 'monde-evolutif',
          code: '03.E.04',
          title: 'Monde évolutif',
          titleEn: 'Rapidly Mutating & Evolving World',
          description: 'L’environnement mute et s’adapte à un rythme accéléré sous la pression des marées solaires.',
          children: [
            {
              id: 'hyper-evolution-world',
              code: '03.E.04.a',
              title: 'Évolution continue en direct',
              titleEn: 'Dynamic Rapid Adaptation World',
              description: 'Les espèces et la topographie se réadaptent chaque saison avec une fluidité saisissante.',
              elements: ['plantes à métamorphose rapide', 'terrains adaptatifs', 'stations de stase génétique'],
              rules: ['Architecture modulaire capable de suivre le changement', 'Lignes de flottaison dynamiques'],
              masterPrompt: `Generate a world whose environments continuously evolve according to biological, environmental and civilizational pressures.`
            }
          ]
        }
      ]
    },
    {
      id: 'para-systemique',
      code: '03.F',
      title: 'Systémique & Logique Émergente',
      titleEn: 'Systemic & Emergent Logic',
      families: [
        {
          id: 'deterministe',
          code: '03.F.01',
          title: 'Déterministe',
          titleEn: 'Deterministic Clockwork World',
          description: 'Monde horloger absolu : chaque événement physique et météorologique découle d’une cause mathématique prévisible.',
          children: [
            {
              id: 'deterministic-clockwork',
              code: '03.F.01.a',
              title: 'Mécanique céleste prédictible',
              titleEn: 'Predictable Clockwork Cosmos',
              description: 'Météo réglée à la seconde près, trajectoires de comètes régulières et cités géométriquement alignées.',
              elements: ['observatoires astronomiques régulateurs', 'baromètres de marée géométrique', 'cités en damier polygonal'],
              rules: ['Ordre causal parfait', 'Absence d’aléa ou de chaos visible'],
              masterPrompt: `Generate a world governed by deterministic causal rules. Every environmental and systemic event must have an identifiable cause.`
            }
          ]
        },
        {
          id: 'probabiliste',
          code: '03.F.02',
          title: 'Probabiliste (Monde quantique)',
          titleEn: 'Probabilistic / Quantum Macro-World',
          description: 'Les lois de la physique quantique se manifestent à l’échelle macroscopique : superposition d’états météo et géologiques.',
          children: [
            {
              id: 'macro-quantum-superposition',
              code: '03.F.02.a',
              title: 'Superposition d’états macroscopiques',
              titleEn: 'Macroscopic Quantum Landscape',
              description: 'Une colline qui est simultanément couverte de fleurs et de neige tant qu’on ne la regarde pas fixement.',
              elements: ['vallées de probabilité', 'observateurs de réduction de paquet d’ondes', 'portes de certitude'],
              rules: ['Définition de l’état par la présence de l’observateur', 'Auras d’incertitude violette'],
              masterPrompt: `Generate a world where events, environmental conditions and systemic outcomes are governed by explicit probabilities rather than fixed deterministic behavior.`
            }
          ]
        },
        {
          id: 'chaotique',
          code: '03.F.03',
          title: 'Chaotique (Effet papillon)',
          titleEn: 'Chaotic / Butterfly Effect World',
          description: 'Une infime variation locale déclenche des changements colossaux à l’autre bout du globe avec une dynamique non-linéaire.',
          children: [
            {
              id: 'butterfly-cascade',
              code: '03.F.03.a',
              title: 'Cascades d’amplification non-linéaires',
              titleEn: 'Non-Linear Dynamic Topography',
              description: 'Le battement d’ailes d’un banc de drones crée une tornade d’azur sur les mers du sud.',
              elements: ['antennes de lissage des turbulences', 'bassins d’amortissement de chaos', 'girouettes quantiques'],
              rules: ['Sensibilité extrême aux conditions initiales', 'Esthétique de flux turbulents soyeux'],
              masterPrompt: `Generate a world in which small variations can create large environmental and civilizational differences while maintaining underlying deterministic rules.`
            }
          ]
        },
        {
          id: 'emergent',
          code: '03.F.04',
          title: 'Émergent (Auto-organisation)',
          titleEn: 'Emergent Self-Organizing Reality',
          description: 'L’environnement et la civilisation s’auto-organisent à partir d’interactions simples locales sans plan d’ensemble.',
          children: [
            {
              id: 'cellular-automata-planet',
              code: '03.F.04.a',
              title: 'Auto-organisation cellulaire planétaire',
              titleEn: 'Self-Organized Emergent Complexity',
              description: 'Réseaux de cités et cours d’eau qui adoptent spontanément les motifs les plus optimaux de la nature.',
              elements: ['ruches urbaines polygonales', 'voies optimisées par mycélium', 'dépôts sédimentaires harmonieux'],
              rules: ['Complexité grandiose issue de règles minimales', 'Esthétique monocoque émergeante'],
              masterPrompt: `Generate an emergent world in Certified Beyond 2126 visual language whose large-scale behavior emerges from interactions between simple local rules rather than predefined global outcomes.`
            }
          ]
        },
        {
          id: 'procedural',
          code: '03.F.05',
          title: 'Procédural',
          titleEn: 'Procedural Seed-Generated World',
          description: 'Monde généré par des graines mathématiques pures déterminant les couches de terrain, biomes et cités.',
          children: [
            {
              id: 'procedural-seed-matrix',
              code: '03.F.05.a',
              title: 'Matrice procédurale pure',
              titleEn: 'Mathematical Seeded Terrain Matrix',
              description: 'Cohérence mathématique absolue du grain de sable à la chaîne de montagnes selon un algorithme parfait.',
              elements: ['colonnes d’ancrage d’algorithme', 'niveaux de détail progressifs', 'recombinaisons de biomes'],
              rules: ['Reproductibilité parfaite', 'Clarté géométrique Beyond 2126'],
              masterPrompt: `Generate a procedural world from deterministic generation rules, seeds, terrain systems, biome rules, settlement rules and infrastructure rules.`
            }
          ]
        },
        {
          id: 'adaptatif',
          code: '03.F.06',
          title: 'Adaptatif',
          titleEn: 'Adaptive Historical Simulation',
          description: 'L’environnement, les cités et la météo se reconfigurent dynamiquement en réponse continue aux actions de leurs habitants.',
          children: [
            {
              id: 'adaptive-responsive-world',
              code: '03.F.06.a',
              title: 'Écosystème à adaptation continue',
              titleEn: 'Continuous Feedback Adaptation World',
              description: 'Les voies de communication s’élargissent d’elles-mêmes quand le trafic augmente et la forêt s’ouvre pour laisser passer les voyageurs.',
              elements: ['routes auto-dilatantes', 'barrages auto-réglables', 'bâtiments modulaires réactifs'],
              rules: ['Réponse immédiate et bienveillante de l’infrastructure', 'Lignes de transition douces'],
              masterPrompt: `Generate an adaptive world whose environment, architecture, ecosystems and civilization change according to the actions of inhabitants and simulated history.`
            }
          ]
        }
      ]
    }
  ]
};
