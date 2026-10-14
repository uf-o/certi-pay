import { WorldRoot } from '../worldsTaxonomyTypes.js';

export const ECHELLE_ROOT: WorldRoot = {
  id: 'echelle',
  number: '04',
  code: 'SCALE',
  title: 'Échelle',
  titleEn: 'Scale & Framing Breadth',
  coreQuestion: 'Quelle portion de cette réalité Certified doit être construite ?',
  description: 'Du micro-monde intérieur à la cité, région, planète entière, système stellaire, galaxie ou macro-cosmos.',
  color: 'blue',
  accentHex: '#2563EB',
  subCategories: [
    {
      id: 'scale-micro',
      code: '04.A',
      title: 'Micro-Mondes & Espaces Fermés',
      titleEn: 'Micro-Worlds & Contained Spaces',
      families: [
        {
          id: 'piece',
          code: '04.A.01',
          title: 'Pièce unique explorable',
          titleEn: 'Single Explorable Room / Chamber',
          description: 'Un intérieur d’exception : salon panoramique de vaisseau, salle des commandes, bibliothèque de stase.',
          children: [
            {
              id: 'single-room-chamber',
              code: '04.A.01.a',
              title: 'Chambre de contemplation panoramique',
              titleEn: 'Panoramic Contemplation Chamber',
              description: 'Vaste pièce monocoque blanche avec baie vitrée courbe en verre fumé ouvrant sur un gouffre stellaire.',
              elements: ['baie vitrée monocoque panoramique', 'sièges moulés ergonomiques', 'console de commande épurée', 'diffuseur de lumière bleue'],
              rules: ['Finition d’orfèvrerie des moindres détails d’ergonomie', 'Éclairage indirect clinique'],
              masterPrompt: `Generate a complete explorable single-room environment in Certified Beyond 2126 style, with coherent architecture, lighting, materials, functional objects, environmental storytelling and spatial logic.`
            }
          ]
        },
        {
          id: 'structure-unique',
          code: '04.A.02',
          title: 'Structure unique / Vaisseau / Station',
          titleEn: 'Single Structure / Vessel / Outpost',
          description: 'Un édifice complet autonome : vaisseau explorateur, phare orbital, tour de recherche isolée.',
          children: [
            {
              id: 'monocoque-vessel-outpost',
              code: '04.A.02.a',
              title: 'Station scientifique isolée',
              titleEn: 'Isolated Science Outpost',
              description: 'Châssis monocoque blanc posé sur un pic, coursives intérieures, baies vitrées fumées et sas hermétiques.',
              elements: ['sas d’amarrage hermétique', 'laboratoire central', 'passerelle panoramique', 'baie moteur à fusion'],
              rules: ['Exploration complète de l’intérieur et de l’extérieur', 'Cohérence ergonomique totale'],
              masterPrompt: `Generate a complete explorable single-structure world such as a spacecraft, tower, house, laboratory or station. Construct every accessible spatial layer and functional subsystem.`
            }
          ]
        },
        {
          id: 'complexe-ferme',
          code: '04.A.03',
          title: 'Complexe fermé / Base autonome',
          titleEn: 'Self-Contained Facility Complex',
          description: 'Ensemble de bâtiments interconnectés par des coursives pressurisées : base lunaire, sanctuaire de données.',
          children: [
            {
              id: 'contained-complex-hub',
              code: '04.A.03.a',
              title: 'Complexe de recherche autonome',
              titleEn: 'Autonomous Research Complex',
              description: 'Dômes reliés par des coursives transparentes, serres hydroponiques, quartiers de vie et puits de lancement.',
              elements: ['coursives tubulaires blanches', 'dômes d’habitation', 'jardins hydroponiques', 'plateformes de fret'],
              rules: ['Circulation étanche fluide', 'Autonomie énergétique et biologique'],
              masterPrompt: `Generate a self-contained complex with multiple interconnected rooms, infrastructure layers, environmental systems, inhabitants or traces of inhabitants and coherent navigation.`
            }
          ]
        }
      ]
    },
    {
      id: 'scale-locaux',
      code: '04.B',
      title: 'Mondes Locaux & Écosystèmes Proches',
      titleEn: 'Local Worlds & Habitats',
      families: [
        {
          id: 'quartier',
          code: '04.B.01',
          title: 'Quartier urbain',
          titleEn: 'Futuristic Urban District',
          description: 'Un quartier complet avec ses rues piétonnes, ses places blanches, ses boutiques de pointe et ses terrasses.',
          children: [
            {
              id: 'urban-district-hub',
              code: '04.B.01.a',
              title: 'Quartier civique Beyond 2126',
              titleEn: 'Civic Urban District',
              description: 'Boulevards réservés aux piétons et aux navettes magnétiques silencieuses, bordés de verdure et de tours fluides.',
              elements: ['places en marbre synthétique', 'arches végétalisées', 'terrasses de café aériennes', 'stations maglev douces'],
              rules: ['Sens de l’échelle humaine dans le gigantisme', 'Absence d’encombrement visuel'],
              masterPrompt: `Generate a complete explorable futuristic district with streets, buildings, public spaces, infrastructure, transportation, vegetation, inhabitants and environmental storytelling.`
            }
          ]
        },
        {
          id: 'ville',
          code: '04.B.02',
          title: 'Ville complète',
          titleEn: 'Complete Coherent City',
          description: 'Réseau de quartiers, voirie, énergie, eau, parcs et bordures avec la nature environnante.',
          children: [
            {
              id: 'city-scale-core',
              code: '04.B.02.a',
              title: 'Métropole côtière monocoque',
              titleEn: 'Coastal Monocoque Metropolis',
              description: 'Plusieurs quartiers spécialisés articulés autour d’un grand canal central.',
              elements: ['quartier civique', 'zone résidentielle aérée', 'complexe portuaire', 'réseau de train magnétique'],
              rules: ['Cohérence des flux de circulation et d’approvisionnement', 'Continuité esthétique entre les ponts et les tours'],
              masterPrompt: `Generate a complete coherent city rather than a collection of buildings. Establish districts, transportation, utilities, water, energy, residential zones, commercial areas, public infrastructure and surrounding terrain.`
            }
          ]
        },
        {
          id: 'megalopole',
          code: '04.B.03',
          title: 'Mégalopole tentaculaire',
          titleEn: 'Sprawling Megalopolis',
          description: 'Conurbation géante de dizaines de millions d’habitants reliant plusieurs centres urbains par des autoroutes à sustentation.',
          children: [
            {
              id: 'megalopolis-conurbation',
              code: '04.B.03.a',
              title: 'Mégalopole polycentrique 2126',
              titleEn: 'Polycentric Megalopolis',
              description: 'Réseau d’arcs urbains monocoques reliés par des ponts suspendus kilométriques au-dessus de deltas préservés.',
              elements: ['pôles d’affaires d’albâtre', 'échangeurs magnétiques étagés', 'zones industrielles automatisées sous terre'],
              rules: ['Organisation modulaire évitant la congestion', 'Lignes d’horizon à couper le souffle'],
              masterPrompt: `Generate a vast interconnected megacity with multiple urban centers, transportation layers, ecological zones, industrial systems and large-scale infrastructure.`
            }
          ]
        },
        {
          id: 'vallee',
          code: '04.B.04',
          title: 'Vallée fermée',
          titleEn: 'Self-Contained Mountain Valley',
          description: 'Un écosystème de vallée encaissée protégé par de hautes crêtes rocheuses abritant villages et cascades.',
          children: [
            {
              id: 'valley-ecosystem',
              code: '04.B.04.a',
              title: 'Vallée sanctuaire alpine',
              titleEn: 'Sanctuary Alpine Valley',
              description: 'Rivière cristalline sinueuse, terrasses agricoles d’un blanc soyeux et chalets monocoques profilés.',
              elements: ['versants rocheux protecteurs', 'rivière centrale limpide', 'ponts en arc fluide', 'villages d’altitude'],
              rules: ['Harmonie totale du relief montagnard et des toitures courbes', 'Microclimat tempéré'],
              masterPrompt: `Generate a complete geographically coherent valley with mountains, rivers, climate zones, ecosystems, settlements and transportation networks.`
            }
          ]
        },
        {
          id: 'ile',
          code: '04.B.05',
          title: 'Île isolée',
          titleEn: 'Isolated Island Ecosystem',
          description: 'Une île océanique autonome avec ses côtes, ses récifs, son pic central et ses installations maritimes.',
          children: [
            {
              id: 'island-haven',
              code: '04.B.05.a',
              title: 'Île laboratoire & Havre marin',
              titleEn: 'Marine Research Island Haven',
              description: 'Plages de sable blanc, récifs coralliens bioluminescents et station de recherche monocoque sur les falaises.',
              elements: ['falaises d’érosion douces', 'lagons turquoises', 'quai d’accostage profilé', 'héliport à sustentation'],
              rules: ['Autarcie insulaire complète', 'Esthétique épurée des rivages'],
              masterPrompt: `Generate a complete island world with coastline, geological structure, ecosystems, settlements, weather systems and transportation.`
            }
          ]
        },
        {
          id: 'foret-locale',
          code: '04.B.06',
          title: 'Forêt locale profonde',
          titleEn: 'Deep Primeval Forest Area',
          description: 'Un grand massif forestier sauvage traversé par des sentiers magnétiques surélevés pour ne pas piétiner l’humus.',
          children: [
            {
              id: 'forest-local-preserve',
              code: '04.B.06.a',
              title: 'Réserve forestière préservée',
              titleEn: 'Elevated Canopy Forest Reserve',
              description: 'Sous-bois brumeux, arbres centenaires et passerelles de verre suspendues pour l’exploration.',
              elements: ['canopée feuillue', 'ruisseaux moussus', 'passerelles surélevées sans piliers au sol', 'abris de contemplation'],
              rules: ['Zéro empreinte sur le sol végétal', 'Silence et respect de la faune'],
              masterPrompt: `Generate a complete explorable forest world with ecological layers from soil to canopy, waterways, fauna, vegetation, settlements and atmospheric conditions.`
            }
          ]
        },
        {
          id: 'desert-local',
          code: '04.B.07',
          title: 'Désert local',
          titleEn: 'Regional Desert Basin',
          description: 'Un bassin aride délimité par des collines rouges avec oasis high-tech et stations de captation solaire.',
          children: [
            {
              id: 'desert-local-oasis',
              code: '04.B.07.a',
              title: 'Oasis technologique de quartz',
              titleEn: 'High-Tech Quartz Desert Oasis',
              description: 'Dunes dorées entourant une coupole blanche où l’eau est condensée et redistribuée à la végétation.',
              elements: ['dunes ondulantes', 'château d’eau atmosphérique blanc', 'palmiers synthétiques régulateurs', 'pistes pour hydroglisseurs'],
              rules: ['Lumière solaire éblouissante et ombre apaisante', 'Surfaces froides au toucher'],
              masterPrompt: `Generate a complete desert world with dunes, rock formations, subterranean systems, oases, settlements, transportation routes, atmospheric effects and survival infrastructure.`
            }
          ]
        },
        {
          id: 'royaume',
          code: '04.B.08',
          title: 'Royaume local',
          titleEn: 'Kingdom-Scale Sovereign Realm',
          description: 'Territoire souverain comprenant une cité royale, des bourgs agricoles, des forêts et des frontières fortifiées.',
          children: [
            {
              id: 'kingdom-sovereign-realm',
              code: '04.B.08.a',
              title: 'Royaume souverain 2126',
              titleEn: 'Sovereign Futuristic Kingdom',
              description: 'Palais central en lévitation au-dessus d’un lac avec terres agricoles circulaires parfaites et bourgs reliés par voie rapide.',
              elements: ['citadelle souveraine blanche', 'campagnes géométriques cultivées', 'frontières lumineuses', 'routes pavées d’énergie'],
              rules: ['Équilibre entre pouvoir central et terroirs locaux', 'Élégance impériale sobre'],
              masterPrompt: `Generate a complete kingdom-scale world containing settlements, wilderness, roads, borders, resources, cultural regions, political centers and natural landmarks.`
            }
          ]
        }
      ]
    },
    {
      id: 'scale-regionaux',
      code: '04.C',
      title: 'Mondes Régionaux & Continentaux',
      titleEn: 'Regional & Continental Worlds',
      families: [
        {
          id: 'region',
          code: '04.C.01',
          title: 'Région géographique',
          titleEn: 'Geographic Region with Multiple Biomes',
          description: 'Un ensemble géographique englobant plusieurs biomes, bassins versants et réseaux de villes.',
          children: [
            {
              id: 'region-multi-biomes',
              code: '04.C.01.a',
              title: 'Bassin régional interconnecté',
              titleEn: 'Interconnected Regional Basin',
              description: 'Transition progressive d’une côte maritime vers des plaines céréalières puis des contreforts montagneux.',
              elements: ['estuaire maritime', 'plaines agricoles', 'montagnes en arrière-plan', 'réseau de transport régional'],
              rules: ['Continuité géographique réaliste', 'Artères de transport unifiées'],
              masterPrompt: `Generate a complete geographic region containing multiple ecosystems, settlements, infrastructure networks, natural landmarks and cultural zones.`
            }
          ]
        },
        {
          id: 'royaume-etendu',
          code: '04.C.02',
          title: 'Royaume étendu / Fédération',
          titleEn: 'Expanded Realm / Planetary Federation',
          description: 'Vaste territoire continental fédérant plusieurs provinces avec diversités culturelles et écologiques unies.',
          children: [
            {
              id: 'federation-realm',
              code: '04.C.02.a',
              title: 'Fédération continentale unie',
              titleEn: 'United Continental Federation',
              description: 'Sept capitales régionales reliées à une métropole fédérale par des tunnels à très grande vitesse.',
              elements: ['capitales provinciales distinctes', 'parlement central flottant', 'réseau de communication quantique'],
              rules: ['Diversité régionale préservée sous une charte architecturale commune'],
              masterPrompt: `Generate a large civilization-scale kingdom containing cities, villages, wilderness, agricultural systems, transportation networks, borders and regional environmental variation.`
            }
          ]
        },
        {
          id: 'continent',
          code: '04.C.03',
          title: 'Continent entier',
          titleEn: 'Entire Continental Landmass',
          description: 'Une masse continentale de millions de kilomètres carrés avec toutes ses zones climatiques de l’équateur au pôle.',
          children: [
            {
              id: 'continent-full-landmass',
              code: '04.C.03.a',
              title: 'Continent complet 2126',
              titleEn: 'Complete Sovereign Continent',
              description: 'Des cordillères plissées aux grands fleuves et deltas, maillé d’infrastructures blanches et de réserves vierges.',
              elements: ['chaînes de montagnes continentales', 'grands bassins fluviaux', 'déserts intérieurs', 'mégalopoles côtières'],
              rules: ['Échelle géographique grandiose', 'Réseau énergétique dorsal royal-blue traversant le continent'],
              masterPrompt: `Generate a complete continent with mountain systems, rivers, deserts, forests, coastlines, climate zones, civilizations and transportation networks.`
            }
          ]
        },
        {
          id: 'archipel-regional',
          code: '04.C.04',
          title: 'Archipel régional étendu',
          titleEn: 'Regional Island Chain / Archipelago',
          description: 'Des centaines d’îles reliées par des autoroutes maritimes, ponts sous-marins et navettes aérodynamiques.',
          children: [
            {
              id: 'regional-archipelago-chain',
              code: '04.C.04.a',
              title: 'Chaîne archipélagique maritime',
              titleEn: 'Interlinked Island Chain Civilization',
              description: 'Mer parsemée d’îles volcaniques reliées par des liaisons submersibles et ports flottants modulaires.',
              elements: ['atolls coralliens', 'canaux de navigation balisés', 'terminaux côtiers aérodynamiques', 'phares quantiques'],
              rules: ['Harmonie maritime souveraine', 'Lignes de flottaison blanches et verre fumé'],
              masterPrompt: `Generate a complete archipelago composed of multiple ecologically and culturally differentiated islands connected through maritime or aerial transportation.`
            }
          ]
        },
        {
          id: 'ocean-regional',
          code: '04.C.05',
          title: 'Océan régional',
          titleEn: 'Regional Ocean Basin & Abyss',
          description: 'Un bassin océanique complet exploré de la surface jusqu’aux plaines abyssales et dorsales volcaniques.',
          children: [
            {
              id: 'regional-ocean-basin',
              code: '04.C.05.a',
              title: 'Bassin océanique complet',
              titleEn: 'Complete Oceanic Basin & Abyssal Rifts',
              description: 'Navigation en surface entre cités flottantes et exploration des fosses abyssales habitées.',
              elements: ['plaine bathyale', 'dorsales océaniques fumantes', 'cités flottantes géantes', 'ascenseurs marins'],
              rules: ['Continuité verticale entre air, surface et profondeurs'],
              masterPrompt: `Generate a navigable oceanic region containing islands, underwater ecosystems, maritime civilizations, weather systems, ocean currents and seafloor geography.`
            }
          ]
        },
        {
          id: 'reseau-cites',
          code: '04.C.06',
          title: 'Réseau de cités',
          titleEn: 'Network of Interlinked Cities',
          description: 'Constellation de cités spécialisées (savoir, finance, écologie, énergie) formant une civilisation en réseau.',
          children: [
            {
              id: 'polycentric-cities-web',
              code: '04.C.06.a',
              title: 'Constellation métropolitaine',
              titleEn: 'Metropolitan Web of Specialized Cities',
              description: 'Chaque ville a sa vocation et communique par des corridors de transport instantanés.',
              elements: ['cité universitaire', 'cité industrielle propre', 'cité portuaire', 'corridors de fret magnétiques'],
              rules: ['Complémentarité fonctionnelle absolue'],
              masterPrompt: `Generate a connected civilization made of multiple cities linked by transportation, communication, energy and economic networks.`
            }
          ]
        },
        {
          id: 'zone-civilisationnelle',
          code: '04.C.07',
          title: 'Zone civilisationnelle',
          titleEn: 'Civilizational Sphere of Influence',
          description: 'Aire culturelle majeure partageant une langue, une philosophie de vie et un langage architectural commun.',
          children: [
            {
              id: 'civilizational-zone-core',
              code: '04.C.07.a',
              title: 'Sphère culturelle unifiée Beyond 2126',
              titleEn: 'Unified Cultural Civilization Sphere',
              description: 'Vaste territoire habité par un même peuple aux coutumes raffinées exprimées dans chaque édifice.',
              elements: ['monuments identitaires', 'styles d’habitations harmonieux', 'centres spirituels et civiques'],
              rules: ['Identité visuelle unie et forte', 'Formes sculpturales emblématiques'],
              masterPrompt: `Generate a large geographic civilization zone with a unified cultural identity but multiple environments, cities, infrastructures and ecological regions.`
            }
          ]
        }
      ]
    },
    {
      id: 'scale-planetaires',
      code: '04.D',
      title: 'Mondes Planétaires Complets',
      titleEn: 'Planetary-Scale Worlds',
      families: [
        {
          id: 'planete-complete',
          code: '04.D.01',
          title: 'Planète complète',
          titleEn: 'Complete Explorable Planet',
          description: 'Le globe entier : du contexte céleste aux continents, océans, climats, biomes et métropoles hiérarchisées.',
          children: [
            {
              id: 'full-planet-experience',
              code: '04.D.01.a',
              title: 'Globe planétaire complet 2126',
              titleEn: 'Complete Continuous Explorable Planet',
              description: 'Une planète entière explorable sans rupture de zoom, depuis l’orbite jusqu’aux ruelles des cités.',
              elements: ['courbure planétaire complète', 'atmosphère stratifiée', 'continents multiples', 'systèmes fluviaux globaux'],
              rules: [
                'Cohérence absolue à toutes les échelles de zoom',
                'Transitions climatiques fluides',
                'Civilisation monocoque harmonieusement distribuée'
              ],
              masterPrompt: `Generate a complete explorable planet in Certified Beyond 2126 visual language. Construct the planet hierarchically from celestial context to planetary geography, atmosphere, climate, continents, oceans, geological structures, biomes, ecosystems, civilizations, cities, transportation networks, infrastructure and points of interest. Every system must be spatially coherent and causally related. Avoid generating disconnected concept-art scenes. The planet must exist as one continuous world with consistent scale, geography, climate, ecology and civilization. Use fluid minimalism, biomimicry, seamless monocoque architecture, pearl-white nano-ceramic, titanium, dark graphite, smoked glass, royal-blue energy systems and subtle violet dimensional effects.`
            }
          ]
        },
        {
          id: 'monde-civilisation',
          code: '04.D.02',
          title: 'Monde-civilisation',
          titleEn: 'Civilization-Dominated Planet',
          description: 'Planète où les systèmes politiques, culturels, économiques et architecturaux sont le sujet central du monde.',
          children: [
            {
              id: 'civilization-planet-focus',
              code: '04.D.02.a',
              title: 'Planète de société globale',
              titleEn: 'Global Society Planetary Grid',
              description: 'Urbanisme global, gouvernance décentralisée et réseaux de production unifiés sur toute la sphère.',
              elements: ['réseau de gouvernance', 'nœuds de distribution d’énergie', 'chantiers de transport planétaires'],
              rules: ['La structure sociale détermine le paysage'],
              masterPrompt: `Generate a planet-scale civilization in which political, cultural, economic, technological and architectural systems are the primary focus. Construct cities, transportation, energy, communication, industry, agriculture and social geography across the planet.`
            }
          ]
        },
        {
          id: 'monde-ecosysteme',
          code: '04.D.03',
          title: 'Monde-écosystème',
          titleEn: 'Ecosystem-Focused Planet',
          description: 'La faune, la flore, les cycles climatiques et les équilibres biologiques sont le sujet premier : la civilisation s’efface.',
          children: [
            {
              id: 'wild-ecosystem-planet',
              code: '04.D.03.a',
              title: 'Sanctuaire écologique planétaire',
              titleEn: 'Planetary Ecological Sanctuary',
              description: 'Une planète sauvage de biomes intacts où les rares cités scientifiques flottent discrètement sans déranger la vie.',
              elements: ['mégafaune libre', 'forêts vierges infinies', 'océans cristallins non pêchés', 'stations de recherche invisibles'],
              rules: ['Domination totale de la nature', 'Infrastructures ultra-discrètes'],
              masterPrompt: `Generate a complete planet-scale ecosystem where biology, climate, geography and ecological interactions are the primary focus. Civilization, if present, must adapt to the ecosystem rather than dominate it.`
            }
          ]
        },
        {
          id: 'monde-environnement',
          code: '04.D.04',
          title: 'Monde-environnement d’exploration',
          titleEn: 'Exploration-First Planet',
          description: 'Planète conçue pour la découverte : panoramas vertigineux, merveilles géologiques et mystères à explorer.',
          children: [
            {
              id: 'exploration-wonders-planet',
              code: '04.D.04.a',
              title: 'Planète de merveilles naturelles',
              titleEn: 'Planetary Exploration Marvels',
              description: 'Arches titanesques, canyons de cristal, gouffres marins et aurores permanentes incitant au voyage.',
              elements: ['monuments naturels grandioses', 'points de vue panoramiques aménagés', 'itinéraires de traversée planétaire'],
              rules: ['Merveille visuelle dans chaque quadrant', 'Navigation stimulante'],
              masterPrompt: `Generate a complete planet designed primarily for exploration. Construct dramatic geography, diverse biomes, navigable environments, landmarks, traversal systems and environmental discoveries while preserving planetary coherence.`
            }
          ]
        }
      ]
    },
    {
      id: 'scale-stellaires',
      code: '04.E',
      title: 'Systèmes Stellaires & Interplanétaires',
      titleEn: 'Star Systems & Orbital Civilizations',
      families: [
        {
          id: 'systeme-solaire',
          code: '04.E.01',
          title: 'Système solaire complet',
          titleEn: 'Complete Star System (Single Star)',
          description: 'Une étoile centrale, ses planètes telluriques et gazeuses, ceintures d’astéroïdes et voies de transit spatiales.',
          children: [
            {
              id: 'solar-system-full',
              code: '04.E.01.a',
              title: 'Système solaire unifié',
              titleEn: 'Unified Solar System Architecture',
              description: 'Étoile centrale dorée, 8 planètes habitées ou exploitées, chantiers d’astéroïdes et routes de vaisseaux régulières.',
              elements: ['étoile centrale', 'planètes en orbite', 'ceinture d’astéroïdes exploitée', 'routes de cargos interplanétaires'],
              rules: ['Mécanique orbitale et échelle des distances préservée', 'Stations relais blanches'],
              masterPrompt: `Generate a complete explorable star system containing a star, planets, moons, asteroid fields, orbital infrastructure, spacecraft routes and civilization where applicable.`
            }
          ]
        },
        {
          id: 'systeme-binaire',
          code: '04.E.02',
          title: 'Système binaire',
          titleEn: 'Binary Star System',
          description: 'Deux soleils en interaction gravitationnelle créant des éclairages spectaculaires et des orbites complexes.',
          children: [
            {
              id: 'binary-stars-system',
              code: '04.E.02.a',
              title: 'Système aux doubles soleils',
              titleEn: 'Binary Star Orbital Complex',
              description: 'Un soleil blanc et une naine bleue illuminant les anneaux des mondes sous des teintes complémentaires.',
              elements: ['étoiles binaires en rotation', 'ombres portées doubles', 'stations de barycentre'],
              rules: ['Jeux d’ombres et de couleurs célestes doubles', 'Climats orbitaux spécifiques'],
              masterPrompt: `Generate a complete binary-star system with two gravitationally interacting stars, planets, moons and civilization adapted to the resulting orbital and lighting conditions.`
            }
          ]
        },
        {
          id: 'systeme-multiple',
          code: '04.E.03',
          title: 'Système multiple',
          titleEn: 'Multiple Star System (3+ Suns)',
          description: 'Trois étoiles ou plus en ballet gravitationnel complexe avec habitats adaptés aux nuits inexistantes.',
          children: [
            {
              id: 'multiple-star-dance',
              code: '04.E.03.a',
              title: 'Ballet stellaire triple',
              titleEn: 'Triple Star Resonance System',
              description: 'Trois soleils tissant des aurores perpétuelles et des cycles de lumière fascinants.',
              elements: ['trio d’étoiles', 'niveaux d’orbites imbriqués', 'stations de régulation thermique'],
              rules: ['Dynamique de lumière continue', 'Architecture à filtres optiques polarisants'],
              masterPrompt: `Generate a complete multi-star system with coherent orbital architecture, planets, moons, habitats and civilization.`
            }
          ]
        },
        {
          id: 'colonies-interplanetaires',
          code: '04.E.04',
          title: 'Colonies interplanétaires',
          titleEn: 'Interplanetary Colonial Network',
          description: 'Civilisation distribuée sur la planète mère, Mars, les lunes de Jupiter et les stations des astéroïdes.',
          children: [
            {
              id: 'interplanetary-colonies-net',
              code: '04.E.04.a',
              title: 'Réseau colonial interplanétaire',
              titleEn: 'System-Wide Colonial League',
              description: 'Villes sous dômes sur les mondes arides, bases minières d’astéroïdes et croiseurs réguliers.',
              elements: ['dômes martiens blancs', 'stations minérales d’astéroïdes', 'ports de chargement orbital'],
              rules: ['Identité culturelle distincte par monde colonial sous la même élégance Beyond 2126'],
              masterPrompt: `Generate a complete interconnected civilization distributed across multiple planets and moons, linked through transportation, communication and energy infrastructure.`
            }
          ]
        },
        {
          id: 'reseau-orbital',
          code: '04.E.05',
          title: 'Réseau orbital',
          titleEn: 'Dense Orbital Station Habitat Network',
          description: 'Une nuée de stations spatiales, chantiers navals et habitats toroïdaux gravitant autour d’un monde d’origine.',
          children: [
            {
              id: 'orbital-stations-mesh',
              code: '04.E.05.a',
              title: 'Couronne orbitale habitée',
              titleEn: 'Habited Planetary Crown Network',
              description: 'Des centaines de stations blanches connectées par des navettes légères formant une seconde planète d’acier et de verre.',
              elements: ['stations toroïdales', 'docks de croiseurs', 'antennes de télécommunications géantes', 'fermes solaires spatiales'],
              rules: ['Circulation spatiale millimétrée', 'Lumière royale bleue guidant les couloirs d’approche'],
              masterPrompt: `Generate a dense orbital civilization consisting of stations, habitats, satellites, shipyards, energy infrastructure and transportation corridors around a planetary or stellar system.`
            }
          ]
        }
      ]
    },
    {
      id: 'scale-galaxies',
      code: '04.F',
      title: 'Galaxies & Structures Stellaires',
      titleEn: 'Galaxies & Interstellar Civilizations',
      families: [
        {
          id: 'galaxie',
          code: '04.F.01',
          title: 'Galaxie complète',
          titleEn: 'Complete Spiral Galaxy Structure',
          description: 'Environnement galactique entier avec ses bras spiraux, ses nébuleuses de naissance stellaire et son bulbe central.',
          children: [
            {
              id: 'spiral-galaxy-core',
              code: '04.F.01.a',
              title: 'Spirale galactique majestueuse',
              titleEn: 'Majestic Spiral Galaxy Cosmos',
              description: 'Bras d’étoiles bleues et blanches, nébuleuses d’hydrogène rose et trou noir supermassif stabilisé au centre.',
              elements: ['bras spiraux', 'pouponnières d’étoiles', 'bulbe galactique brillant', 'trous noirs centraux'],
              rules: ['Échelle cosmique de centaines de milliers d’années-lumière', 'Profondeur visuelle abyssale'],
              masterPrompt: `Generate a complete galaxy-scale environment containing stellar systems, nebulae, black holes, star-forming regions, civilizations and large-scale spatial structures.`
            }
          ]
        },
        {
          id: 'galaxie-habitee',
          code: '04.F.02',
          title: 'Galaxie habitée',
          titleEn: 'Populated Galactic Commonwealth',
          description: 'Des millions de civilisations peuplant les bras spiraux, unies par des corridors de voyage quantique.',
          children: [
            {
              id: 'populated-galaxy-web',
              code: '04.F.02.a',
              title: 'Toile galactique 2126',
              titleEn: 'Galactic Highway Web of Civilizations',
              description: 'Points de lumière bleu roi matérialisant les carrefours de civilisation au milieu des nébuleuses.',
              elements: ['routes hyperspatiales balisées', 'stations de saut galactique', 'capitales de secteur stellaire'],
              rules: ['Cohérence spatiale des corridors de navigation'],
              masterPrompt: `Generate a galaxy populated by multiple civilizations distributed across different stellar environments and connected by interstellar infrastructure.`
            }
          ]
        },
        {
          id: 'empire-galactique',
          code: '04.F.03',
          title: 'Empire galactique',
          titleEn: 'Galactic Empire / Planetary League',
          description: 'Une administration politique centrale régissant des milliers de mondes avec flottes diplomatiques souveraines.',
          children: [
            {
              id: 'galactic-empire-core',
              code: '04.F.03.a',
              title: 'Administration galactique souveraine',
              titleEn: 'Unified Galactic Imperium',
              description: 'Monde-capitale central émettant des lois et de l’énergie vers des secteurs périphériques prospères.',
              elements: ['croiseurs impériaux d’albâtre', 'relais de télépathie optique', 'monde-capitale cathédrale'],
              rules: ['Souveraineté des formes architecturales', 'Discipline formelle absolue'],
              masterPrompt: `Generate a galaxy-spanning civilization with interconnected worlds, transportation corridors, administrative centers, energy systems and culturally differentiated regions.`
            }
          ]
        },
        {
          id: 'reseau-civilisations',
          code: '04.F.04',
          title: 'Réseau de civilisations',
          titleEn: 'Federation of Independent Civilizations',
          description: 'Une alliance d’espèces et de mondes indépendants coopérant sans autorité impériale centrale.',
          children: [
            {
              id: 'alliance-civilizations-net',
              code: '04.F.04.a',
              title: 'Alliance des peuples d’étoiles',
              titleEn: 'League of Sovereign Star Peoples',
              description: 'Échanges commerciaux et scientifiques réguliers entre civilisations aux physiques très variées.',
              elements: ['enclaves diplomatiques multispécifiques', 'gares de transbordement neutres', 'banques de savoir partagées'],
              rules: ['Respect des diversités biologiques dans les infrastructures d’accueil'],
              masterPrompt: `Generate a galaxy-scale network of independent civilizations connected through trade, communication, portals or transportation systems.`
            }
          ]
        },
        {
          id: 'guerre-galactique',
          code: '04.F.05',
          title: 'Guerre galactique',
          titleEn: 'Galactic War Front & Contested Stars',
          description: 'Un conflit d’échelle interstellaire : forteresses d’interdiction, corridors de blocus et mondes fortifiés.',
          children: [
            {
              id: 'galactic-war-front',
              code: '04.F.05.a',
              title: 'Ligne de front interstellaire',
              titleEn: 'Interstellar Frontline & Fortified Bastions',
              description: 'Champs de mines gravitationnelles, boucliers planétaires et escadres de patrouille profilées en titane.',
              elements: ['stations de défense orbitales', 'boucliers d’occlusion stellaire', 'croiseurs d’interception'],
              rules: ['Tension dramatique visible dans l’espace', 'Signaux d’alerte pourpre et bleu vif'],
              masterPrompt: `Generate a galaxy-scale environment shaped by conflict between multiple civilizations. Show the spatial consequences through destroyed infrastructure, military corridors, fortified systems, refugee worlds and contested regions.`
            }
          ]
        }
      ]
    },
    {
      id: 'scale-macrocosmos',
      code: '04.G',
      title: 'Macro-Cosmos & Multivers',
      titleEn: 'Macro-Cosmos & Omniverse',
      families: [
        {
          id: 'univers',
          code: '04.G.01',
          title: 'Univers complet',
          titleEn: 'Complete Physical Universe',
          description: 'La totalité du continuum spatio-temporel avec ses milliards de galaxies et ses vides intergalactiques.',
          children: [
            {
              id: 'universal-continuum',
              code: '04.G.01.a',
              title: 'Continuum universel',
              titleEn: 'Complete Universal Continuum',
              description: 'Toile cosmique de filaments de matière reliant des amas de galaxies comme des neurones lumineux.',
              elements: ['filaments de matière cosmique', 'superamas de galaxies', 'vides intergalactiques abyssaux'],
              rules: ['Perspective cosmologique globale', 'Harmonie de la toile cosmique'],
              masterPrompt: `Generate a complete universe-scale world structure containing galaxies, clusters, intergalactic environments, cosmic phenomena and civilization at multiple scales.`
            }
          ]
        },
        {
          id: 'multivers-scale',
          code: '04.G.02',
          title: 'Multivers hiérarchique',
          titleEn: 'Hierarchical Multiverse Bubble Matrix',
          description: 'Bulles d’univers multiples flottant dans l’espace d’inflation éternelle, reliées par des branes.',
          children: [
            {
              id: 'multiverse-bubble-matrix',
              code: '04.G.02.a',
              title: 'Matrice de bulles d’univers',
              titleEn: 'Multiversal Bubble Brane Matrix',
              description: 'Chaque sphère abrite un univers distinct avec ses propres constantes de physique.',
              elements: ['bulles de branes translucides', 'ponts de flux quantiques', 'vides extradimensionnels'],
              rules: ['Lisibilité spatiale des frontières entre univers'],
              masterPrompt: `Generate a hierarchical multiverse containing multiple universes, each with potentially different cosmologies, physical laws, civilizations and visual identities.`
            }
          ]
        },
        {
          id: 'reseau-dimensionnel',
          code: '04.G.03',
          title: 'Réseau dimensionnel',
          titleEn: 'Higher-Dimensional Web & Fold Pathways',
          description: 'Réseau de tunnels spatiaux et de repliements à 5 dimensions ou plus pour naviguer entre les mondes.',
          children: [
            {
              id: 'dimensional-web-corridors',
              code: '04.G.03.a',
              title: 'Corridors à haute dimension',
              titleEn: 'High-Dimensional Transit Corridors',
              description: 'Tunnels de lumière violette et blanche traversant les dimensions supérieures pour voyager instantanément.',
              elements: ['tunnels de Calabi-Yau', 'portes de repliement', 'vaisseaux à géométrie 5D'],
              rules: ['Rendu tangible de géométries normalement invisibles', 'Accents d’énergie violette'],
              masterPrompt: `Generate a navigable network connecting multiple dimensions through portals, tunnels, folds or higher-dimensional structures.`
            }
          ]
        },
        {
          id: 'realite-fractale',
          code: '04.G.04',
          title: 'Réalité fractale macroscopique',
          titleEn: 'Recursive Fractal Reality',
          description: 'Structure cosmique récursive où les atomes contiennent des univers et les univers sont les atomes d’un cosmos supérieur.',
          children: [
            {
              id: 'recursive-fractal-cosmos',
              code: '04.G.04.a',
              title: 'Cosmos récursif à l’infini',
              titleEn: 'Infinitely Nested Fractal Reality',
              description: 'Plongée vertigineuse où chaque niveau d’échelle révèle une nouvelle civilisation florissante.',
              elements: ['univers emboîtés', 'frontières d’échelle récursives', 'stations d’observation d’infiniment grand/petit'],
              rules: ['Auto-similarité stricte sans perte de clarté'],
              masterPrompt: `Generate a recursive cosmological structure where universes contain worlds that contain universes, following consistent fractal rules.`
            }
          ]
        },
        {
          id: 'omnivers',
          code: '04.G.05',
          title: 'Omnivers',
          titleEn: 'Omniversal Transcendent Lattice',
          description: 'La somme de toutes les cosmologies, imaginaires, dimensions et réalités possibles dans une unité suprême.',
          children: [
            {
              id: 'omniversal-lattice',
              code: '04.G.05.a',
              title: 'Structure omniverselle intégrale',
              titleEn: 'Complete Omniversal Navigational Lattice',
              description: 'Le sommet de l’architecture du Worldbuilding Beyond 2126 : la carte de tous les possibles organisée.',
              elements: ['nœuds d’omniprésence', 'matrices d’intégration causale', 'foyers d’harmonie ultime'],
              rules: ['Clarté souveraine absolue', 'Pureté immaculée, blanc céramique et lumière bleue éternelle'],
              masterPrompt: `Generate a conceptual omniversal structure containing arbitrary cosmologies, timelines, dimensions and realities organized through a coherent higher-order navigation system.`
            }
          ]
        }
      ]
    }
  ]
};
