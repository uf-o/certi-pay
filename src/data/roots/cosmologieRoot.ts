import { WorldRoot } from '../worldsTaxonomyTypes.js';

export const COSMOLOGIE_ROOT: WorldRoot = {
  id: 'cosmologie',
  number: '01',
  code: 'COSMO',
  title: 'Cosmologie',
  titleEn: 'Cosmology',
  coreQuestion: 'De quoi le monde est-il physiquement constitué ?',
  description: 'Architecture spatiale, géométrie, matière, géologie et topologie fondamentale de l’environnement.',
  color: 'blue',
  accentHex: '#2563EB',
  subCategories: [
    {
      id: 'cosmo-planetaires',
      code: '01.A',
      title: 'Structures Planétaires Naturelles',
      titleEn: 'Natural Planetary Structures',
      families: [
        {
          id: 'tellurique',
          code: '01.A.01',
          title: 'Monde tellurique',
          titleEn: 'Terrestrial / Rocky Planet',
          description: 'Planète rocheuse sphérique avec continents, océans, failles tectoniques et transitions biomes.',
          children: [
            {
              id: 'tellurique-temperee',
              code: '01.A.01.a',
              title: 'Planète tempérée',
              titleEn: 'Temperate Planet',
              description: 'Grands continents verdoyants, mers tempérées, chaînes plissées et deltas hydrologiques.',
              elements: ['continents', 'océans', 'mers', 'rivières', 'montagnes', 'vallées', 'forêts', 'plaines'],
              rules: [
                'Sphéricité et géographie continue',
                'Transitions climatiques équateur-pôles',
                'Réseaux hydrologiques drainant vers les océans',
                'Architecture monocoque blanche intégrée aux reliefs'
              ],
              masterPrompt: `Generate a complete Certified Beyond 2126 terrestrial world. Construct a coherent spherical rocky planet with large continental masses, oceans, mountain chains, rivers, valleys, forests, deserts, polar regions and biologically plausible ecological transitions. Use fluid minimalism, biomimetic geography and seamless monocoque-inspired architecture wherever civilization appears. The world must feel physically navigable and spatially continuous rather than like disconnected concept-art locations. Use pearl-white and titanium-gray advanced structures, dark graphite cores, smoked glass, royal-blue #2563EB energy systems and subtle violet dimensional accents. Establish atmosphere, climate, hydrology, terrain elevation, settlements, transportation networks and civilization density. Generate the world as a coherent explorable 3D environment, with cinematic scale, realistic spatial relationships, atmospheric depth, distant horizons and layered environmental detail. Certified / Beyond 2126 visual language, ultra-detailed, photorealistic 3D worldbuilding.`
            },
            {
              id: 'tellurique-tropicale',
              code: '01.A.01.b',
              title: 'Planète tropicale',
              titleEn: 'Tropical Planet',
              description: 'Océans tièdes, jungles humides continues, lagons cristallins et archipels coralliens.',
              elements: ['jungles équatoriales', 'mangroves', 'lagons', 'barrières de corail', 'cités lacustres'],
              rules: ['Humidité constante', 'Faune et flore luxuriantes', 'Structures flottantes et sur pilotis monocoques'],
              masterPrompt: `Generate a complete Certified Beyond 2126 tropical terrestrial planet. Construct an environment dominated by warm equatorial oceans, dense lush rain forests, crystalline coral archipelagos and towering cloudscapes. Seamless pearl-white ceramic platforms, biomimetic stilt architecture, and floating hydrodynamic research hubs with royal-blue power conduits integrate smoothly into dense green mangroves and azure lagoons.`
            },
            {
              id: 'tellurique-aride',
              code: '01.A.01.c',
              title: 'Planète aride',
              titleEn: 'Arid Planet',
              description: 'Vastes plateaux rocheux, canyons érodés, dunes dorées et oasis géothermiques.',
              elements: ['plateaux rocheux', 'dunes de sable', 'canyons', 'oasis', 'puits d’eau atmosphériques'],
              rules: ['Rareté de l’eau liquide en surface', 'Vents éoliens violents', 'Architecture en nano-céramique réfléchissante'],
              masterPrompt: `Generate an arid rocky planet in Certified Beyond 2126 visual language. Sweeping wind-sculpted stone canyons, golden dune seas, and dry mineral basins with sparse geothermal oases. Elegant aerodynamic white monocoque citadels utilize atmospheric water condensators illuminated by royal-blue energy veins, casting crisp shadows under intense solar glare.`
            },
            {
              id: 'tellurique-polaire',
              code: '01.A.01.d',
              title: 'Planète polaire',
              titleEn: 'Polar / Tundra Planet',
              description: 'Calottes glaciaires gigantesques, mers froides chargées d’icebergs et toundras périglaciaires.',
              elements: ['glaciers', 'icebergs', 'fjords gelés', 'grottes de glace', 'aurores polaires'],
              rules: ['Températures négatives globales', 'Thermo-régulation par double coque sous vide', 'Systèmes thermiques royal-blue'],
              masterPrompt: `Generate a polar terrestrial planet in Certified Beyond 2126 aesthetic. Vast ancient glaciers, deep blue fjords with drifting icebergs, and permafrost tundras under sweeping celestial auroras. Thermal insulated monocoque installations in titanium and pearl-white ceramic anchor directly into granite nunataks with radiant royal-blue thermal energy rings.`
            },
            {
              id: 'tellurique-montagneuse',
              code: '01.A.01.e',
              title: 'Planète montagneuse',
              titleEn: 'Mountainous Planet',
              description: 'Chaînes orogéniques culminant à haute altitude, vallées suspendues et pics acérés.',
              elements: ['sommets escarpés', 'vallées suspendues', 'cols venteux', 'ponts suspendus', 'abîmes rocheux'],
              rules: ['Topographie escarpée extrême', 'Transports aéroportés et téléphériques magnétiques', 'Dômes pressurisés d’altitude'],
              masterPrompt: `Generate a mountainous rocky planet in Certified Beyond 2126 style. Monumental sharp tectonic peaks rising above sea of clouds, high-altitude alpine plateaus, and vertigo-inducing chasms. Aerodynamic monocoque pavilions and maglev sky-bridges cling to sheer cliff walls, with royal-blue navigation beacons piercing mountain mist.`
            },
            {
              id: 'tellurique-volcanique',
              code: '01.A.01.f',
              title: 'Planète volcanique',
              titleEn: 'Volcanic Planet',
              description: 'Écorce basaltique sombre sillonnée de failles de magma et caldeiras réaménagées en centrales géothermiques.',
              elements: ['volcans actifs', 'champs basaltiques', 'fleuves de lave', 'geysers', 'caldeiras exploitées'],
              rules: ['Activité tectonique intense', 'Boucliers de graphite et régulateurs de chaleur', 'Contrastes visuels sombres et lumière bleue'],
              masterPrompt: `Generate a volcanic terrestrial world in Certified Beyond 2126 design language. Basaltic obsidian plains, towering active calderas and glowing mineral fissures harnessed by monumental white titanium geothermal harvesters. Monocoque research citadels suspended on magnetic anti-heat dampeners with royal-blue cooling rings contrasting against dark mineral crusts.`
            },
            {
              id: 'tellurique-continentale',
              code: '01.A.01.g',
              title: 'Planète continentale',
              titleEn: 'Continental Mass Planet',
              description: 'Gigantesques masses de terre intérieures avec variations climatiques saisonnières extrêmes.',
              elements: ['steppes infinies', 'grands lacs', 'forêts boréales', 'bassins fluviaux', 'mégalopoles intérieures'],
              rules: ['Effet d’éloignement des océans', 'Climats continentaux contrastés', 'Réseaux de transport terrestre ultra-rapides'],
              masterPrompt: `Generate a vast continental terrestrial planet in Certified Beyond 2126 design. Sprawling interior plains, immense river basins, endless boreal forests and inland seas. High-speed monocoque hyperloop networks and clean aerodynamic inland settlements stretch across infinite horizons with royal-blue signal conduits.`
            },
            {
              id: 'tellurique-archipelagique',
              code: '01.A.01.h',
              title: 'Planète archipélagique',
              titleEn: 'Archipelagic Planet',
              description: 'Myriades d’îles et atolls émergeant d’un vaste océan avec liaisons maritimes et submersibles.',
              elements: ['îles volcaniques', 'atolls', 'détroits', 'cités côtières', 'ports submersibles'],
              rules: ['Absence de grands blocs continentaux', 'Civilisation marine interconnectée', 'Cités flottantes monocoques'],
              masterPrompt: `Generate an archipelagic terrestrial world in Certified Beyond 2126 aesthetic. Thousands of emergent islands, volcanic atolls, crystalline lagoons and deep oceanic straits connected by floating aerodynamic monocoque port cities. Seamless pearl-white ceramic platforms anchor into coastal shelf formations with royal-blue luminescent water conduits and dark titanium breakwaters.`
            }
          ]
        },
        {
          id: 'monobiome',
          code: '01.A.02',
          title: 'Monde monobiome',
          titleEn: 'Mono-Biome Planet',
          description: 'Un écosystème géant unifié détermine l’ensemble du climat, de la faune et des habitations.',
          children: [
            {
              id: 'monobiome-xero-rocheux',
              code: '01.A.02.a',
              title: 'Xéro-monde : désert rocheux',
              titleEn: 'Xero-World: Rocky Desert',
              description: 'Plateaux érodés, aiguilles de calcaire, canyons de grès et cités troglodytes aérodynamiques.',
              elements: ['plateaux de pierre', 'arches naturelles', 'canyons', 'extracteurs atmosphériques'],
              rules: ['Végétation xérophytique argentée', 'Architecture taillée et lissée', 'Captation d’humidité par rosée'],
              masterPrompt: `Generate a complete Certified Beyond 2126 mono-biome rocky desert planet. Towering sandstone monoliths, dry canyon labyrinths, and mineral flats. Modern monocoque habitations with white nano-composite shells, subterranean atmospheric moisture wellheads glowing with royal-blue conduits, and zero-drag transport trains gliding above plateaus.`
            },
            {
              id: 'monobiome-xero-sable',
              code: '01.A.02.b',
              title: 'Xéro-monde : désert de sable',
              titleEn: 'Xero-World: Sand Desert',
              description: 'Océans de dunes mouvantes à perte de vue, tempêtes de silice et cités flottant sur le sable.',
              elements: ['dunes géantes', 'ergs infinis', 'stations nomades à sustentation', 'collecteurs solaires'],
              rules: ['Mobilité permanente face à l’avancée du sable', 'Aérodynamisme zéro-friction', 'Panneaux solaires fumés haute efficacité'],
              masterPrompt: `Generate a complete Certified Beyond 2126 sand-desert planet dominated by an infinite ocean of shifting dunes. Sculpted wave-like quartz ripples, aerodynamic monocoque crawling citadels on anti-friction skids, and solar collection arrays pulsing with royal-blue power links beneath clear turquoise skies.`
            },
            {
              id: 'monobiome-xero-cristallin',
              code: '01.A.02.c',
              title: 'Xéro-monde : désert cristallin',
              titleEn: 'Xero-World: Crystalline Desert',
              description: 'Plaines de cristaux de quartz et de sel étincelants réfractant la lumière en spectres prismatiques.',
              elements: ['forêts de cristal', 'piliers prismatiques', 'lacs de sel desséchés', 'sanctuaires d’optique'],
              rules: ['Réfraction de la lumière stellaire', 'Extraction d’énergie piézoélectrique', 'Surfaces immaculées résonantes'],
              masterPrompt: `Generate a crystalline desert world in Certified Beyond 2126 visual language. Vast blinding plains of translucent hexagonal quartz and mineral crystals that refract sunlight into prismatic spectrums. Monocoque research temples in white titanium and smoked glass harvest piezoelectric resonance with royal-blue focal lenses.`
            },
            {
              id: 'monobiome-xero-volcanique',
              code: '01.A.02.d',
              title: 'Xéro-monde : désert volcanique',
              titleEn: 'Xero-World: Volcanic Ash Desert',
              description: 'Désert noir de cendres et de scories basaltiques sans eau, parsemé de fumerolles soufrées.',
              elements: ['dunes de cendres noires', 'fumerolles', 'cratères d’impact', 'dômes pressurisés scellés'],
              rules: ['Filtration atmosphérique intégrale', 'Contraste saisissant noir et blanc', 'Éclairage bleu roi vif'],
              masterPrompt: `Generate a volcanic desert world in Certified Beyond 2126 aesthetic. Endless expanses of black volcanic ash dunes, sulfur vents, and glassy basalt crags. Seamless white ceramic sealed biospheres stand out against the soot-black terrain with royal-blue air-scrubbing filaments.`
            },
            {
              id: 'monobiome-glacio-planete',
              code: '01.A.02.e',
              title: 'Glacio-monde : planète glaciaire',
              titleEn: 'Glacio-World: Ice Planet',
              description: 'Écorce globale de glace solide, crevasses abyssales, tempêtes de neige et cités sous dômes thermiques.',
              elements: ['banquise globale', 'glaciers millénaires', 'grottes de glace azur', 'thermodômes sous-glaciaires'],
              rules: ['Isolation thermique sous vide', 'Énergie géothermique interne diffusant des halos bleutés', 'Surfaces anti-givre'],
              masterPrompt: `Generate a complete Certified Beyond 2126 glacio-world planet covered in eternal blue glacial shelves and frozen oceanic plains. Seamless monocoque thermal domes in pearl white and insulated titanium burrow into massive ice ridges. Sub-ice transit tubes lit with royal-blue LED guides cut through translucid permafrost under faint polar auroras.`
            },
            {
              id: 'monobiome-glacio-neigeuse',
              code: '01.A.02.f',
              title: 'Glacio-monde : planète neigeuse',
              titleEn: 'Glacio-World: Snow Covered World',
              description: 'Neige éternelle recouvrant collines douces, forêts fossilisées et vallées blanches silencieuses.',
              elements: ['manteau neigeux profond', 'crêtes poudreuses', 'stations météo aérodynamiques', 'lacs gelés'],
              rules: ['Silence acoustique naturel', 'Structures arrondies pour éviter l’accumulation de neige', 'Systèmes de fonte thermique'],
              masterPrompt: `Generate a snow-covered planetary world in Certified Beyond 2126 style. Infinite soft undulating snowfields, frozen white pine silhouettes, and peaceful blinding white horizons. Seamless monocoque pods with curved self-clearing roofs and royal-blue heat lines emit gentle mist into the crisp silent air.`
            },
            {
              id: 'monobiome-glacio-sous-glaciaire',
              code: '01.A.02.g',
              title: 'Glacio-monde : océan sous-glaciaire',
              titleEn: 'Glacio-World: Subglacial Ocean',
              description: 'Sous des kilomètres de banquise, un océan liquide obscur abrite la vie autour de cheminées hydrothermales.',
              elements: ['toit de glace suspendu', 'abîmes liquides', 'fumerolles chaudes', 'cités sous-marines suspendues'],
              rules: ['Pression abyssale extrême', 'Bioluminescence naturelle et éclairage artificiel bleu roi', 'Ancrage au plafond de glace'],
              masterPrompt: `Generate a subglacial ocean world in Certified Beyond 2126 design. Beneath an immense ceiling of solid compressed blue ice, a dark planetary ocean thrives around thermal chimneys. Submersible monocoque colonies in white ceramic cling to inverted ice keels, illuminated by royal-blue floodlights and alien bioluminescent plumes.`
            },
            {
              id: 'monobiome-glacio-fracture',
              code: '01.A.02.h',
              title: 'Glacio-monde : monde de glace fracturée',
              titleEn: 'Glacio-World: Fractured Ice World',
              description: 'Forces de marée brisant continuellement la glace en blocs titanesques compressés avec failles ouvertes.',
              elements: ['pack de compression', 'murs de glace verticaux', 'failles avec vapeur', 'ponts télescopiques'],
              rules: ['Mouvement tectonique de glace', 'Infrastructures sur vérins gyroscopiques', 'Champs de force stabilisateurs'],
              masterPrompt: `Generate a fractured ice world in Certified Beyond 2126 aesthetic. Colossal shifting tectonic ice plates colliding into vertical pressure ridges with steaming turquoise chasms. Adaptive monocoque outposts resting on self-leveling hydraulic legs span across moving chasms with flexible royal-blue energy conduits.`
            },
            {
              id: 'monobiome-hydro-ocean',
              code: '01.A.02.i',
              title: 'Hydro-monde : océan mondial',
              titleEn: 'Hydro-World: Global Ocean',
              description: 'Aucune terre émergée : un océan mondial infini avec de gigantesques cités flottantes auto-stabilisées.',
              elements: ['océan mondial sans rive', 'houle planétaire', 'mégapoles flottantes', 'stations bathypélagiques'],
              rules: ['Absorption dynamique de la houle', 'Génération d’énergie marémotrice', 'Navigation par hydroptères profilés'],
              masterPrompt: `Generate a complete Certified Beyond 2126 water world with no natural dry land. An endless majestic ocean hosting self-stabilizing monocoque floating cities, submersible transport vessels, and deep-sea research anchors. Sleek pearl-white hulls with royal-blue hydrodynamic energy lines glide over crystalline cerulean deeps.`
            },
            {
              id: 'monobiome-hydro-archipels',
              code: '01.A.02.j',
              title: 'Hydro-monde : archipels mineurs',
              titleEn: 'Hydro-World: Minor Atoll Chains',
              description: 'Minuscules récifs et bancs de sable corallien servant de points d’ancrage à une civilisation marine.',
              elements: ['bancs de sable blanc', 'lagons turquoise', 'quais en nacre synthétique', 'dômes sous-marins'],
              rules: ['Impact minimal sur les écosystèmes coralliens', 'Architecture biomimétique marine', 'Véhicules amphibies'],
              masterPrompt: `Generate a shallow water atoll world in Certified Beyond 2126 style. Tiny coral sand bars scattered across brilliant turquoise shallows, linked by transparent submerged hyperloop tubes and organic monocoque docks. Pearl-white structures mimic manta ray silhouettes with royal-blue underwater beacon arrays.`
            },
            {
              id: 'monobiome-hydro-cites',
              code: '01.A.02.k',
              title: 'Hydro-monde : cités océaniques',
              titleEn: 'Hydro-World: Oceanic Megacities',
              description: 'Villes de millions d’habitants flottant librement en suivant les courants marins équatoriaux.',
              elements: ['mégalopoles flottantes', 'fermes d’algues spirulinières', 'chantiers navals modulaires', 'digues d’amortissement'],
              rules: ['Autonomie alimentaire et énergétique totale', 'Orientation automatique selon le vent', 'Circulation interne par canaux lisses'],
              masterPrompt: `Generate a futuristic oceanic megacity world in Certified Beyond 2126 design. Vast self-contained floating hexagonal city modules with gleaming white monocoque residential arcs, central ocean thermal energy conversion towers, and royal-blue magnetic transit lanes skimming above calm waters.`
            },
            {
              id: 'monobiome-hydro-sous-marin',
              code: '01.A.02.l',
              title: 'Hydro-monde : civilisation sous-marine',
              titleEn: 'Hydro-World: Submarine Civilizations',
              description: 'Civilisation établie sur les plaines abyssales et les fosses océaniques sous cloches de titane et verre fumé.',
              elements: ['dômes abyssaux pressurisés', 'ascenseurs océaniques', 'faune luminescente', 'routes de sous-marins'],
              rules: ['Résistance à des milliers d’atmosphères', 'Éclairage diffus bleu roi et pourpre', 'Transports sans bulles par hydro-magnétisme'],
              masterPrompt: `Generate an abyssal submarine civilization in Certified Beyond 2126 aesthetic. Towering monocoque pressurized domes and interconnected glass corridors resting on oceanic trenches thousands of meters deep. White titanium hulls, panoramic smoked glass observation chambers, and glowing royal-blue sonoluminescence channels amidst glowing deep-sea fauna.`
            },
            {
              id: 'monobiome-arboro-foret',
              code: '01.A.02.m',
              title: 'Arboro-monde : forêt mondiale',
              titleEn: 'Arboro-World: Global Forest Canopy',
              description: 'Arbres titanesques de plusieurs kilomètres formant une canopée habitable continue au-dessus du sol obscur.',
              elements: ['arbres titanesques', 'canopée habitable', 'passerelles biomimétiques', 'lacs suspendus dans les branches'],
              rules: ['Symbiose totale avec les végétaux', 'Habitats suspendus sans clous ni coupes', 'Énergie bio-luminescente'],
              masterPrompt: `Generate a complete Certified Beyond 2126 mega-forest world where kilometer-tall trees form a continuous planetary canopy. Seamless white monocoque pods cling to giant boughs, connected by aerodynamic sky bridges and biological elevators. Royal-blue bio-light pulses through fungal networks under a misty emerald atmosphere.`
            },
            {
              id: 'monobiome-arboro-jungle',
              code: '01.A.02.n',
              title: 'Arboro-monde : jungle mondiale',
              titleEn: 'Arboro-World: Global Rainforest',
              description: 'Jungle tropicale dense planétaire avec des lianes gigantesques, cours d’eau suspendus et biomes étagés.',
              elements: ['canopée multicouche', 'pluies tièdes continues', 'fleurs géantes bioluminescentes', 'stations d’observation'],
              rules: ['Contrôle d’humidité permanent', 'Architecture anti-corrosion biologique', 'Recherche génétique de pointe'],
              masterPrompt: `Generate a global rainforest world in Certified Beyond 2126 style. Multi-tiered emerald jungles of colossal scale, shrouded in warm rain mists, with giant bioluminescent flora. Seamless pearl-white research pods and aerial walkways weave between ancient trunks with royal-blue environmental sensing halos.`
            },
            {
              id: 'monobiome-arboro-geante',
              code: '01.A.02.o',
              title: 'Arboro-monde : forêt géante de sequoias titanesques',
              titleEn: 'Arboro-World: Colossal Sequoia Forest',
              description: 'Troncs de 500 mètres de diamètre creusés intérieurement pour former des cités verticales entières.',
              elements: ['troncs cathédrales', 'ascenseurs de sève', 'balcons panoramiques extérieurs', 'ponts aériens naturels'],
              rules: ['Végétaux vivants et respectés', 'Cités verticales intégrées dans le bois vivant', 'Ventilation naturelle par les stomates'],
              masterPrompt: `Generate a giant sequoia world in Certified Beyond 2126 aesthetic. Colossal ancient tree trunks hundreds of meters wide that host entire vertical cities within naturally hollowed heartwoods. Elegant white monocoque balconies, panoramic glass lounges, and royal-blue levitation shafts rise through the canopy towards brilliant sunlit clouds.`
            },
            {
              id: 'monobiome-arboro-racinaire',
              code: '01.A.02.p',
              title: 'Arboro-monde : réseau racinaire planétaire',
              titleEn: 'Arboro-World: Planetary Root Network',
              description: 'Écosystème souterrain grandiose forgé par un unique arbre-monde dont les racines enveloppent le globe.',
              elements: ['grottes racinaires', 'veines de sève lumineuse', 'cavités habitées', 'chambres d’incubation'],
              rules: ['Navigation le long des canaux de sève', 'Lumière biologique dorée et bleue', 'Structures monocoques nichées entre les racines'],
              masterPrompt: `Generate a planetary root network world in Certified Beyond 2126 style. Massive intertwined subterranean root archways creating cathedral caverns lit by amber sap pulses. Minimalist white monocoque pods suspend from ancient living wood with royal-blue bio-energy connectors.`
            },
            {
              id: 'monobiome-autres-marais',
              code: '01.A.02.q',
              title: 'Marais-monde',
              titleEn: 'Swamp World / Wetland Planet',
              description: 'Mares stagnantes miroitantes, brouillards denses, cyprès géants et cités sur bouées à sustentation.',
              elements: ['eaux dormantes', 'brumes violettes', 'roseaux de carbone', 'dômes à pression positive'],
              rules: ['Déshumidificateurs et filtres à spores', 'Coques étanches en céramique hydrophobe', 'Systèmes sonars'],
              masterPrompt: `Generate a swamp world in Certified Beyond 2126 design. Vast reflective wetlands shrouded in misty twilight, twisted giant cypress knees, and luminescent marsh waters. Pure white monocoque aerodynamic stilt stations stand above stagnant mirrored waters with royal-blue warning beacons piercing thick atmospheric fog.`
            },
            {
              id: 'monobiome-autres-volcan',
              code: '01.A.02.r',
              title: 'Volcan-monde',
              titleEn: 'Volcano World / Magma Planet',
              description: 'Terre couverte de milliers de cheminées volcaniques éjectant cendres et fusions minérales en continu.',
              elements: ['bouches éruptives', 'lacs de soufre', 'plateformes magnétiques anti-chaleur', 'collecteurs d’ions'],
              rules: ['Surfaces blindées en graphite et titane', 'Refroidissement actif par cryo-fluides bleus', 'Activité géothermique maximale'],
              masterPrompt: `Generate a continuous volcano world in Certified Beyond 2126 visual language. A dark planetary crust illuminated by thousands of erupting volcanic fissures and glowing molten rivers. Suspended white heat-shielded monocoque citadels hover above magma seas on magnetic fields with royal-blue cooling rings.`
            },
            {
              id: 'monobiome-autres-champignon',
              code: '01.A.02.s',
              title: 'Champignon-monde (Myco-monde)',
              titleEn: 'Mushroom / Fungal Spore World',
              description: 'Forêts d’agarics titanesques, réseaux mycéliens phosphorescents et atmosphère riche en spores luminescentes.',
              elements: ['champignons géants à chapeau', 'spores lumineuses flottantes', 'réseau mycélien sous-terrain', 'biodômes scellés'],
              rules: ['Filtration hermétique absolue', 'Communication de données via le mycélium', 'Lumière douce bleutée et violette'],
              masterPrompt: `Generate a giant fungal spore world in Certified Beyond 2126 aesthetic. Towering translucent mushroom canopies hundreds of meters high releasing glowing spore clouds in twilight atmosphere. Minimalist white monocoque habitat pods perch atop fungal stalks, with royal-blue fiber-optic mycelial links syncing with natural bio-networks.`
            },
            {
              id: 'monobiome-autres-corail',
              code: '01.A.02.t',
              title: 'Corail-monde',
              titleEn: 'Coral Reef World',
              description: 'Biosphère calcaire vivante où les structures coralliennes émergent hors de l’eau formant des montagnes marines.',
              elements: ['montagnes de corail émergées', 'grottes perforées', 'piscines d’eau salée', 'coques bio-minérales'],
              rules: ['Croissance minérale continue', 'Architecture biomimétique poreuse et lisse', 'Écoulement naturel des marées'],
              masterPrompt: `Generate a coral world in Certified Beyond 2126 design. Towering organic coral mountains that rise out of shallow crystalline waters into the open air. Sculpted white monocoque buildings blend seamlessly into porous living limestone formations with royal-blue tide-harnessing channels.`
            },
            {
              id: 'monobiome-autres-toundra',
              code: '01.A.02.u',
              title: 'Toundra-monde',
              titleEn: 'Tundra World / Permafrost Planet',
              description: 'Plaines infinies d’herbes rases, sol gelé, lichens dorés sous un ciel d’acier et cités profilées pour le blizzard.',
              elements: ['pergélisol', 'lacs thermokarstiques', 'herbes argentées', 'antennes radio paraboliques'],
              rules: ['Vents réguliers et froids', 'Fondations thermiques isolées', 'Énergie éolienne de surface'],
              masterPrompt: `Generate a global tundra planet in Certified Beyond 2126 style. Boundless rolling permafrost plains with golden arctic lichens, shallow thaw lakes, and distant snow-dusted crags. Aerodynamic monocoque settlements shaped like smooth river stones minimize wind resistance, accented by royal-blue guidance runways.`
            },
            {
              id: 'monobiome-autres-savane',
              code: '01.A.02.v',
              title: 'Savane-monde',
              titleEn: 'Savanna World / Golden Steppe',
              description: 'Herbes hautes dorées à perte de vue, baobabs synthétiques titanesques, faune mégathérienne et cités solaires.',
              elements: ['étendues d’herbe dorée', 'acacias géants', 'falaises d’ocre', 'canaux d’irrigation blancs'],
              rules: ['Saisons sèches et humides marquées', 'Architecture ombragée à double peau', 'Capteurs solaires intégrés'],
              masterPrompt: `Generate a global savanna world in Certified Beyond 2126 aesthetic. Endless sweeping plains of tall golden grasses under radiant double suns, dotted with colossal umbrella trees and reddish plateaus. Sleek white monocoque canopies provide shaded luxury habitations with royal-blue solar irrigation fountains.`
            },
            {
              id: 'monobiome-autres-cristallin',
              code: '01.A.02.w',
              title: 'Monde cristallin',
              titleEn: 'Crystalline World / Mineral Lattice',
              description: 'Montagnes géométriques de fluorite, améthyste et quartz géant où la lumière se propage par diffraction.',
              elements: ['pics géométriques parfaits', 'cavernes de géodes géantes', 'ponts de cristal poli', 'résonateurs photoniques'],
              rules: ['Structure atomique macroscopique', 'Transmission de données par laser interne', 'Architecture taillée au diamant'],
              masterPrompt: `Generate a crystalline world in Certified Beyond 2126 visual language. Enormous geometric crystal spires, natural diamond-faceted mountains, and deep violet geode canyons. Pristine white ceramic and titanium laboratories nestle directly into crystal facets with royal-blue photonic laser communication beams.`
            },
            {
              id: 'monobiome-autres-nuageux',
              code: '01.A.02.x',
              title: 'Monde nuageux (Monde gazeux habitable)',
              titleEn: 'Cloud World / Gas Giant Biosphere',
              description: 'Océans de nuages denses dans la troposphère tempérée d’une planète géante gazeuse sans surface solide.',
              elements: ['couches nuageuses stratifiées', 'orages d’ammoniac lointains', 'cités aérostats blanches', 'navires à ailes solaires'],
              rules: ['Absence de sol ferme', 'Lévitation par flottaison thermique et anti-gravité', 'Turbulences atmosphériques'],
              masterPrompt: `Generate a cloud-world habitable gas giant atmosphere in Certified Beyond 2126 style. Infinite golden and pastel cloud layers illuminated by planetary rings above. Colossal floating monocoque air-cities, aerodynamic aerostat platforms, and white soaring glider transports drift gracefully with royal-blue stabilization fields.`
            }
          ]
        },
        {
          id: 'creux',
          code: '01.A.03',
          title: 'Monde creux',
          titleEn: 'Hollow Earth / Concentric World',
          description: 'Intérieur planétaire habitable doté d’une gravité inversée et d’un soleil central.',
          children: [
            {
              id: 'creux-cavernes',
              code: '01.A.03.a',
              title: 'Cavernes habitables cyclopéennes',
              titleEn: 'Habitable Cyclopean Caverns',
              description: 'Réseaux de grottes de milliers de kilomètres sous l’écorce avec leur propre atmosphère et forêts souterraines.',
              elements: ['voûtes rocheuses gigantesques', 'stalactites monumentales', 'forêts phosphorescentes', 'cités suspendues'],
              rules: ['Éclairage par cristaux luminescents', 'Atmosphère dense et protégée des radiations', 'Piliers de soutènement monocoques'],
              masterPrompt: `Generate a cyclopean hollow cavern world in Certified Beyond 2126 visual language. Enormous subterranean vaults spanning hundreds of kilometers, stalactite cities suspended from granite ceilings, and subterranean bioluminescent valleys. Seamless pearl-white research colonies and royal-blue elevator shafts connect cavern floor to ceiling.`
            },
            {
              id: 'creux-oceans',
              code: '01.A.03.b',
              title: 'Océans intérieurs',
              titleEn: 'Inner Hollow Oceans',
              description: 'Mers intérieures concaves où l’horizon monte vers le ciel, bordées de falaises de basalte.',
              elements: ['eaux concaves', 'îles centrales flottantes', 'courants hydrothermiques', 'navires solaires internes'],
              rules: ['Courbure ascendante visible', 'Faible gravité apparente', 'Éclairage diffus depuis le noyau'],
              masterPrompt: `Generate an inner ocean hollow world in Certified Beyond 2126 aesthetic. Vast concave sea where the horizon curves upwards into the distance, enclosed beneath a crystalline planetary crust. Sleek white monocoque hydrofoil vessels skim over tranquil waters towards illuminated inner archipelagos pulsing with royal-blue guides.`
            },
            {
              id: 'creux-civilisation',
              code: '01.A.03.c',
              title: 'Civilisation souterraine',
              titleEn: 'Subterranean Advanced Civilizations',
              description: 'Civilisation ultra-avancée ayant bâti ses métropoles dans les strates géologiques internes protégées.',
              elements: ['étages urbains forés', 'puits thermiques', 'boulevards de lumière blanche', 'ascenseurs maglev'],
              rules: ['Sécurité sismique absolue', 'Cycles de jour simulés par illumination de plafond', 'Architecture monocoque concave'],
              masterPrompt: `Generate a subterranean advanced civilization in Certified Beyond 2126 design. Vast multi-tiered cities carved into internal planetary strata with monumental white nano-ceramic terraces, curved plazas, and vertical transportation tubes glowing with royal-blue energy veins.`
            },
            {
              id: 'creux-noyau',
              code: '01.A.03.d',
              title: 'Noyau lumineux / Soleil intérieur',
              titleEn: 'Luminous Inner Core / Micro-Sun',
              description: 'Une micro-étoile en lévitation gravitationnelle au centre géométrique illumine les continents intérieurs.',
              elements: ['étoile miniature centrale', 'horizon concave planétaire', 'piliers de stase gravitationnelle', 'continents inversés'],
              rules: ['Courbure ascendante à 360 degrés', 'Soleil central suspendu', 'Gravité centrifuge vers l’extérieur'],
              masterPrompt: `Generate a complete Hollow Earth world in the Certified Beyond 2126 visual language. Construct a colossal habitable interior planet containing concentric geological layers, enormous caverns, underground oceans, forests, settlements, transportation corridors and a luminous artificial or natural inner sun. The internal horizon must feel planetary and immense. Build civilizations into the geological structures using seamless monocoque architecture, biomimetic forms and advanced subterranean infrastructure. Use pearl-white ceramic, titanium, graphite, smoked glass, royal-blue energy systems and subtle violet illumination.`
            },
            {
              id: 'creux-concentrique',
              code: '01.A.03.e',
              title: 'Monde concentrique (Sphères emboîtées)',
              titleEn: 'Concentric Nested Shell World',
              description: 'Plusieurs coquilles sphériques habitables emboîtées les unes dans les autres, reliées par des tours pivots.',
              elements: ['coquilles multiples', 'piliers vertébraux de liaison', 'climats différenciés par strate', 'portes de transit'],
              rules: ['Gravité et pression calibrées par niveau', 'Circulation par ascenseurs axiaux', 'Matériaux ultrarésistants'],
              masterPrompt: `Generate a concentric shell world in Certified Beyond 2126 style. Multiple nested spherical crusts inside a single planet, each hosting distinct atmospheric conditions and landscapes. Monumental white monocoque structural columns connect outer and inner planetary spheres, with royal-blue conduits distributing gravitational stabilization.`
            }
          ]
        }
      ]
    },
    {
      id: 'cosmo-megastructures',
      code: '01.B',
      title: 'Mégastructures Artificielles',
      titleEn: 'Artificial Megastructures',
      families: [
        {
          id: 'monde-cite',
          code: '01.B.01',
          title: 'Monde-cité (Œcuménopole)',
          titleEn: 'City-World / Ecumenopolis',
          description: 'La planète entière est une mégapole continue de tours, voies magnétiques et dômes superposés.',
          children: [
            {
              id: 'cite-ecumenopole',
              code: '01.B.01.a',
              title: 'Œcuménopole planétaire',
              titleEn: 'Planetary Ecumenopolis',
              description: 'Des centaines de niveaux urbains continus enveloppant toute la sphère planétaire.',
              elements: ['niveaux urbains infinis', 'puits de lumière solaires', 'autoroutes aériennes', 'centres administratifs'],
              rules: ['Hiérarchie verticale de circulation', 'Circulation magnétique zéro émission', 'Surfaces blanches lisses sans aspérités'],
              masterPrompt: `Generate a complete planet-scale city-world in the Certified Beyond 2126 aesthetic. The entire world is an interconnected megacity rather than a natural planet with isolated cities. Construct continuous urban layers, megastructures, transportation networks, vertical habitats, energy infrastructure, ecological zones, industrial systems and residential civilizations. Use seamless monocoque architecture, organic aerodynamic towers, floating infrastructure, levitating transit systems, pearl-white nano-silk ceramic, titanium, dark graphite cores, smoked glass and royal-blue energy lines.`
            },
            {
              id: 'cite-ville-verticale',
              code: '01.B.01.b',
              title: 'Ville verticale monumentale',
              titleEn: 'Vertical Arcology World',
              description: 'Tours de plusieurs dizaines de kilomètres de haut abritant chacune la population d’un pays.',
              elements: ['arcologies kilométriques', 'parcs suspendus intérieurs', 'ascenseurs sub-orbitaux', 'contreforts biomimétiques'],
              rules: ['Étagement écologique interne', 'Structures monocoques résistant au vent de haute altitude', 'Lumière royale bleue'],
              masterPrompt: `Generate a vertical arcology city-world in Certified Beyond 2126 visual language. Monumental white monocoque towers reaching into the stratosphere with layered internal biospheres, hanging botanical sky-plazas, and royal-blue maglev transit shafts ascending through cloud decks.`
            },
            {
              id: 'cite-ville-souterraine',
              code: '01.B.01.c',
              title: 'Ville souterraine globale',
              titleEn: 'Global Subterranean City',
              description: 'Mégacité entièrement enfouie dans le sous-sol laissant la surface sauvage ou stérile.',
              elements: ['niveaux sous-terrains', 'soleils de plafond artificiels', 'galeries de transport', 'jardins hydroponiques'],
              rules: ['Protection intégrale contre l’espace', 'Ventilation et éclairage bio-rythmé', 'Céramiques isolantes blanches'],
              masterPrompt: `Generate a global subterranean city in Certified Beyond 2126 aesthetic. Endless architectural levels descending deep into geological strata, pristine white tunnels with integrated royal-blue guidance lighting, and sweeping subterranean amphitheaters lit by artificial skylights.`
            },
            {
              id: 'cite-ville-flottante',
              code: '01.B.01.d',
              title: 'Ville flottante planétaire',
              titleEn: 'Floating Ocean/Cloud City World',
              description: 'Archipel infini de plateformes et cités aérobie ou marines couvrant la surface sans toucher le sol.',
              elements: ['plateformes modulaires', 'ponts télescopiques', 'anneaux d’atterrissage', 'systèmes de ballast'],
              rules: ['Mobilité et recombinaison urbaine', 'Stabilisation gyroscopique continue', 'Halls panoramiques en verre fumé'],
              masterPrompt: `Generate a floating city-world in Certified Beyond 2126 design. Vast interconnected aerodynamic buoyant platforms drifting in geometric formations over mist-covered planetary plains. Sculpted white monocoque hulls, panoramic smoked-glass domes, and glowing royal-blue levitation rings.`
            },
            {
              id: 'cite-ville-orbitale',
              code: '01.B.01.e',
              title: 'Ville orbitale / Anneau orbital',
              titleEn: 'Orbital Ring City',
              description: 'Un anneau urbain rigide en orbite basse géostationnaire relié à la terre par des dizaines d’ascenseurs spatiaux.',
              elements: ['ruban orbital continu', 'ascenseurs spatiaux câblés', 'ports stellaires', 'stations de gravité centrifuge'],
              rules: ['Gravité par rotation ou stase', 'Perspective spectaculaire sur la planète en contrebas', 'Lignes d’énergie blanc/bleu'],
              masterPrompt: `Generate an orbital ring city-world in Certified Beyond 2126 visual language. A continuous gleaming white megastructure encircling a planet in low orbit, anchored by monumental space elevator tethers. Monocoque orbital harbors and observation lounges face both the curving planet below and the deep cosmos, laced with royal-blue energy tracks.`
            },
            {
              id: 'cite-ville-reseau',
              code: '01.B.01.f',
              title: 'Ville-réseau (Polycentrisme distribué)',
              titleEn: 'Distributed Network City-World',
              description: 'Nœuds urbains ultra-denses reliés par des lignes de transport hyperloop préservant la nature entre les nœuds.',
              elements: ['nœuds urbains hexagonaux', 'tubes hyperloop sous vide', 'corridors écologiques intacts', 'gares de croisement'],
              rules: ['Préservation de 90% des espaces naturels', 'Connexions ultra-rapides point-à-point', 'Architecture minimaliste intégrée'],
              masterPrompt: `Generate a distributed network city-world in Certified Beyond 2126 style. Geometric pristine white urban nodes embedded into pristine virgin nature, interconnected by high-speed vacuum transit tubes with royal-blue power conduits, demonstrating absolute balance between civilization and wilderness.`
            }
          ]
        },
        {
          id: 'monde-anneau',
          code: '01.B.02',
          title: 'Monde-anneau (Ringworld)',
          titleEn: 'Ringworld / Orbital Halo',
          description: 'Ruban habitable colossal encerclant une étoile, avec murs de rétention atmosphérique.',
          children: [
            {
              id: 'ringworld-stellar',
              code: '01.B.02.a',
              title: 'Anneau stellaire complet',
              titleEn: 'Complete Stellar Ringworld',
              description: 'Le ruban habitable encercle complètement le soleil : la courbure monte à l’infini dans le ciel.',
              elements: ['courbure ascendante infinie', 'murs de rétention atmosphérique', 'plaques d’ombrage orbitales', 'océans continus'],
              rules: [
                'Gravité artificielle par rotation centrifuge',
                'Arche constamment visible au zénith',
                'Infrastructures monocoques colossales greffées sur la face externe'
              ],
              masterPrompt: `Generate a complete artificial Ringworld in the Certified Beyond 2126 visual language: a colossal habitable ring surrounding a star. Construct the inner habitable surface, atmospheric containment, planetary-scale infrastructure, oceans, mountains, cities, forests and transportation systems following the ring curvature. Establish artificial gravity through rotation and make the curvature visually perceptible at large scales. Integrate seamless monocoque megastructures, floating infrastructure, royal-blue energy systems and violet stellar illumination. The star must remain central to the entire world composition. Create a coherent explorable 3D environment spanning natural landscapes and civilization-scale engineering.`
            }
          ]
        },
        {
          id: 'dyson-world',
          code: '01.B.03',
          title: 'Dyson World & Essaim Orbital',
          titleEn: 'Dyson Swarm / Star Harvester',
          description: 'Nuée géante d’habitats et de collecteurs d’énergie enserrant une étoile en orbites synchronisées.',
          children: [
            {
              id: 'dyson-swarm',
              code: '01.B.03.a',
              title: 'Essaim de Dyson coordonné',
              titleEn: 'Coordinated Dyson Swarm',
              description: 'Des myriades de stations géantes reliées par des faisceaux d’énergie bleu roi autour d’un soleil.',
              elements: ['capteurs stellaires géants', 'habitats toriques', 'ponts de micro-ondes', 'chantiers spatiaux'],
              rules: [
                'L’étoile centrale domine la perspective et l’échelle',
                'Faisceaux de transfert d’énergie concentrés',
                'Coques en nano-céramique réfléchissante'
              ],
              masterPrompt: `Generate a complete Certified Beyond 2126 Dyson civilization surrounding a star. Construct a vast distributed network of energy collectors, habitats, orbital cities, industrial structures, communication systems and transportation corridors around the central star. Do not represent the Dyson structure as a simple solid sphere unless explicitly requested; prioritize a complex spatial swarm of coordinated megastructures. Use white ceramic, titanium, graphite, smoked glass, royal-blue energy conduits and subtle violet stellar effects. Establish orbital hierarchy, scale, density and energy flow. The result should communicate an entire civilization engineered around stellar energy harvesting.`
            }
          ]
        }
      ]
    },
    {
      id: 'cosmo-fragmentes',
      code: '01.C',
      title: 'Mondes Fragmentés & Flottants',
      titleEn: 'Fragmented & Floating Worlds',
      families: [
        {
          id: 'archipel-celeste',
          code: '01.C.01',
          title: 'Archipel céleste',
          titleEn: 'Sky Archipelago',
          description: 'Continents et îles rocheuses en lévitation gravitationnelle dans une atmosphère respirable.',
          children: [
            {
              id: 'sky-islands',
              code: '01.C.01.a',
              title: 'Îles flottantes célestes',
              titleEn: 'Floating Sky Islands',
              description: 'Roches en sustentation magnétique, cascades chutant dans le vide et aéronefs monocoques.',
              elements: ['îles flottantes', 'cascades dans le vide', 'ponts de force', 'ports d’atterrissage aériens'],
              rules: [
                'Densité atmosphérique permettant le vol ouvert',
                'Champs de répulsion gravitationnelle sous les rochers',
                'Voies aériennes balisées par des balises bleu roi'
              ],
              masterPrompt: `Generate a complete floating-island world in the Certified Beyond 2126 visual language. Construct a vast three-dimensional environment made of physically coherent floating continents, islands, cliffs, forests, settlements, waterfalls, atmospheric layers and aerial transportation corridors. Each island must have independent geography while remaining part of one planetary ecosystem. Connect regions through levitating infrastructure, airships, bridges, portals or energy pathways. Use biomimetic terrain, seamless monocoque architecture, pearl-white structures, graphite interiors, royal-blue levitation fields and subtle violet atmospheric phenomena. The world must feel vertically navigable, spatially immense and fully explorable.`
            },
            {
              id: 'sky-continents',
              code: '01.C.01.b',
              title: 'Continents flottants majeurs',
              titleEn: 'Colossal Floating Continents',
              description: 'Masses de terre de milliers de kilomètres flottant à différentes altitudes avec leurs propres montagnes.',
              elements: ['plaques continentales en lévitation', 'étagements d’altitude', 'ponts de transit quantiques', 'vents laminaires'],
              rules: ['Différences de climat selon l’étage aérien', 'Régulation de gravité active', 'Structures de liaison blanches'],
              masterPrompt: `Generate a colossal floating continent world in Certified Beyond 2126 aesthetic. Massive landmasses thousands of kilometers wide hovering at staggered altitudes above cloud seas. White aerodynamic transit stations, quantum suspension bridges, and royal-blue levitation guide arrays weave between continent tiers.`
            },
            {
              id: 'sky-aerien',
              code: '01.C.01.c',
              title: 'Monde aérien pur (Sans sol)',
              titleEn: 'Pure Aerial Atmosphere World',
              description: 'Un monde d’atmosphère infinie où la vie et la civilisation ne reposent que sur des îles de roche flottante et des dirigeables.',
              elements: ['courants-jets d’air pur', 'nuages stratifiés', 'aéronefs biomimétiques', 'villes anémométriques'],
              rules: ['Navigation par voiles et gravité', 'Énergie éolienne et solaire pure', 'Formes fuselées d’oiseaux marins'],
              masterPrompt: `Generate a pure aerial world in Certified Beyond 2126 style. Boundless breathable atmosphere of layered turquoise clouds, soaring monocoque bio-inspired sky-cruisers, and floating crystalline aeries tethered by royal-blue energy cables beneath clear celestial suns.`
            },
            {
              id: 'sky-orbital',
              code: '01.C.01.d',
              title: 'Archipel orbital',
              titleEn: 'Orbital Debris Archipelago',
              description: 'Fragments rocheux et stations en orbite serrée formant une ceinture d’îlots habitables dans le vide.',
              elements: ['roches orbitales sous bulles d’air', 'passerelles sous vide', 'propulseurs ioniques', 'dômes d’observation'],
              rules: ['Gravité simulée sous dômes', 'Poussière d’étoiles et horizon courbé de la planète', 'Éclairage franc et précis'],
              masterPrompt: `Generate an orbital archipelago world in Certified Beyond 2126 visual language. An orbit of shattered asteroidal fragments and white monocoque bio-domes orbiting a brilliant ringed world. Transparent pressurized transit tubes with royal-blue indicator lights link floating colonies across zero-g voids.`
            },
            {
              id: 'sky-navires',
              code: '01.C.01.e',
              title: 'Monde de navires volants',
              titleEn: 'Flying Ships & Nomad Sky Fleet World',
              description: 'Civilisation entièrement nomade vivant sur des centaines d’immenses vaisseaux monocoques sillonnant les ciels.',
              elements: ['flottes de croiseurs célestes', 'quais d’amarrage aériens', 'routes migratoires célestes', 'hangars volants'],
              rules: ['Formes aérodynamiques pures', 'Coques céramiques blanches', 'Champs de propulsion royal-blue silencieux'],
              masterPrompt: `Generate a sky-fleet world in Certified Beyond 2126 design. Vast coordinated armadas of white aerodynamic flying vessels and floating aerodynamic skyports cruising permanently above endless cumulus banks, linked by royal-blue energy formation beams.`
            }
          ]
        },
        {
          id: 'monde-brise',
          code: '01.C.02',
          title: 'Monde brisé (Fractured World)',
          titleEn: 'Shattered Planetary Fragments',
          description: 'Planète disloquée dont les fragments majeurs sont retenus par des ancres de stase gravitationnelle.',
          children: [
            {
              id: 'shattered-fracture',
              code: '01.C.02.a',
              title: 'Planète fracturée',
              titleEn: 'Fractured Planet Crust',
              description: 'Fragments rocheux géants séparés par des abîmes de vide où le noyau magmatique pulse doucement.',
              elements: ['plaques tectoniques disloquées', 'noyau exposé', 'ponts énergétiques', 'champs de débris'],
              rules: [
                'Gravité maintenue par des relais artificiels',
                'Plaques monocoques blanches soudant les fractures',
                'Accents d’énergie violette marquant les ruptures'
              ],
              masterPrompt: `Generate a complete fractured-world environment in Certified Beyond 2126 style. The planet has been structurally broken into enormous geographic fragments separated by voids, gravity fields and atmospheric gaps. Construct surviving continents, exposed geological interiors, floating debris, fractured oceans, abandoned infrastructure and civilizations adapting to the broken topology. Maintain coherent gravitational and atmospheric behavior. Use seamless white monocoque structures contrasting against dark graphite geological cavities, royal-blue stabilization fields and violet energy anomalies. The world should communicate planetary-scale fragmentation while remaining physically navigable.`
            },
            {
              id: 'shattered-ruines',
              code: '01.C.02.b',
              title: 'Ruines planétaires & vestiges',
              titleEn: 'Planetary Ruins & Ancient Fragments',
              description: 'Fragments d’un monde ancien colonisés par une civilisation renaissante qui en restaure la topologie.',
              elements: ['mégalithes brisés', 'chantiers de soudure quantique', 'grues magnétiques géantes', 'nouveaux biomes en cloche'],
              rules: ['Contraste entre l’ancien détruit et le nouveau monocoque blanc parfait', 'Efforts de cicatrisation visible'],
              masterPrompt: `Generate a world of planetary ruins and reconstructive architecture in Certified Beyond 2126 style. Colossal shattered tectonic fragments being systematically repaired by monumental white nano-ceramic trusses and royal-blue gravitational stabilization tethers.`
            }
          ]
        }
      ]
    },
    {
      id: 'cosmo-stratifies',
      code: '01.D',
      title: 'Mondes Stratifiés & Verticaux',
      titleEn: 'Stratified & Vertical Worlds',
      families: [
        {
          id: 'monde-vertical',
          code: '01.D.01',
          title: 'Monde vertical',
          titleEn: 'Vertical World / Tower World',
          description: 'Monde organisé le long d’un axe de hauteur titanesque : tour-monde, montagne-monde, arbre-monde.',
          children: [
            {
              id: 'vertical-tour',
              code: '01.D.01.a',
              title: 'Tour-monde kilométrique',
              titleEn: 'Kilometric Megatower World',
              description: 'Une tour centrale de dizaines de kilomètres de large traversant les strates de la biosphère.',
              elements: ['étages de biosphères', 'ascenseurs orbitaux', 'contreforts biomimétiques', 'nuages d’étage'],
              rules: [
                'Chaque strate possède sa pression et sa faune dédiée',
                'Colonnes vertébrales en titane sombre et coques de céramique blanche',
                'Flux de fluides énergétiques ascendants royal-blue'
              ],
              masterPrompt: `Generate a complete vertically layered world in the Certified Beyond 2126 aesthetic. The world must be organized primarily along a colossal vertical axis rather than a conventional horizontal planet. Construct distinct ecological, architectural and civilizational layers connected by elevators, transit shafts, bridges, aerial corridors and monumental vertical infrastructure. Each layer should have its own environmental identity while remaining structurally connected. Use seamless monocoque architecture, biomimetic vertical forms, pearl-white ceramic, titanium, graphite and royal-blue energy systems. Emphasize extreme vertical scale, atmospheric depth and visual continuity.`
            },
            {
              id: 'vertical-montagne',
              code: '01.D.01.b',
              title: 'Montagne-monde (Pic infini)',
              titleEn: 'Mountain-World / Infinite Peak',
              description: 'Une montagne si colossale que ses contreforts abritent les océans et son sommet dépasse l’atmosphère.',
              elements: ['versants continentaux', 'zones de végétation étagées', 'cols de haute altitude', 'sanctuaires de crête'],
              rules: ['Gradient d’air et de gravité le long des pentes', 'Cités sculptées dans la roche recouverte de coques blanches'],
              masterPrompt: `Generate an infinite mountain-world in Certified Beyond 2126 visual language. A planetary-scale geological peak whose base contains oceans and whose summit pierces the stars. Multi-tiered white monocoque arcologies climb the ridges, laced with royal-blue maglev funicular tracks.`
            },
            {
              id: 'vertical-arbre',
              code: '01.D.01.c',
              title: 'Arbre-monde cosmique (Yggdrasil futuriste)',
              titleEn: 'Cosmic World-Tree Arcology',
              description: 'Un végétal biomimétique colossal ancré au centre du monde dont les branches soutiennent des pays entiers.',
              elements: ['tronc titanesque', 'branches portant des terres et des lacs', 'fleurs habitables', 'sève luminescente'],
              rules: ['Symbiose mécanique et botanique', 'Énergie bio-quantique', 'Voies de circulation le long des ramures'],
              masterPrompt: `Generate a cosmic tree world in Certified Beyond 2126 aesthetic. An immense biomimetic world-tree supporting complete kingdoms on its spreading branches. Sleek pearl-white monocoque residences merge with living bark, lit by royal-blue vascular conduits and glowing blossoms.`
            },
            {
              id: 'vertical-empire',
              code: '01.D.01.d',
              title: 'Empire vertical',
              titleEn: 'Vertical Stratified Empire',
              description: 'Société organisée en castes physiques : abîmes de maintenance, cités intermédiaires et flèches impériales.',
              elements: ['strats sociales visibles', 'ascenseurs réservés', 'aérodromes de zénith', 'ateliers d’abîme'],
              rules: ['Hiérarchie visuelle stricte', 'Pureté maximale de la céramique vers le haut', 'Lumières de balisage bleu et pourpre'],
              masterPrompt: `Generate a vertical empire world in Certified Beyond 2126 design. Towering architectural tiers reflecting civilization hierarchy, from industrial titanium foundations below clouds to sublime pure-white monocoque imperial spires gleaming under blue daylight.`
            }
          ]
        }
      ]
    },
    {
      id: 'cosmo-exotiques',
      code: '01.E',
      title: 'Mondes Exotiques & Non-Euclidiens',
      titleEn: 'Exotic & Non-Euclidean Worlds',
      families: [
        {
          id: 'monde-plat',
          code: '01.E.01',
          title: 'Monde plat (Planar World)',
          titleEn: 'Flat / Planar World',
          description: 'Une plaine gigantesque suspendue dans le cosmos avec rebords vertigineux et cascades dans l’éther.',
          children: [
            {
              id: 'flat-planar',
              code: '01.E.01.a',
              title: 'Disque planétaire planar',
              titleEn: 'Planar Cosmic Disc',
              description: 'Plan infini avec atmosphère retenue par des boucliers de bordure et soleils orbitant au-dessus.',
              elements: ['rebord mondial abrupt', 'cascades dans le vide', 'boucliers d’enceinte', 'continents géométriques'],
              rules: [
                'Règles gravitationnelles uniformes perpendiculaires au plan',
                'Absence de courbure d’horizon : perspective infinie',
                'Infrastructures monocoques blanches le long du rebord'
              ],
              masterPrompt: `Generate a complete flat-world cosmology in Certified Beyond 2126 visual language. Construct an immense planar world suspended within a larger cosmic environment. Establish its edges, supporting structures, atmospheric boundary, celestial surroundings, continents, oceans and civilizations. Replace ordinary planetary curvature with deliberate planar geometry while maintaining internally coherent environmental rules. Use fluid minimalism, biomimetic landscapes and seamless futuristic architecture with pearl-white ceramic, titanium, graphite and royal-blue energy systems.`
            }
          ]
        },
        {
          id: 'monde-toroidal',
          code: '01.E.02',
          title: 'Monde toroïdal (Donut World)',
          titleEn: 'Toroidal World',
          description: 'Planète en forme de tore complet où la gravité et les climats varient entre l’intérieur et l’extérieur.',
          children: [
            {
              id: 'torus-planet',
              code: '01.E.02.a',
              title: 'Tore habitable à deux soleils',
              titleEn: 'Habitable Binary-Sun Torus',
              description: 'Le trou central dévoile les continents du versant opposé à travers les nuages.',
              elements: ['horizon à double courbure', 'puits central vide', 'vents circulaires toroïdaux', 'réseaux de câbles d’arche'],
              rules: [
                'Courbure visible dans l’axe transverse et longitudinal',
                'L’anneau opposé est toujours visible dans le ciel diurne',
                'Infrastructures monocoques épousant la courbure spécifique'
              ],
              masterPrompt: `Generate a complete toroidal world in Certified Beyond 2126 style. Construct a habitable world shaped as a massive torus with continuous terrain, oceans, atmosphere and civilization following its geometry. Make the curvature and inner void perceptible from multiple scales. Design transportation, climate, water flow, architecture and ecosystems specifically around toroidal topology. Use seamless monocoque structures, biomimetic forms, white ceramic, titanium, dark graphite and royal-blue energy systems.`
            }
          ]
        },
        {
          id: 'monde-fractal',
          code: '01.E.03',
          title: 'Monde fractal',
          titleEn: 'Fractal Topology World',
          description: 'Paysages récursifs où les reliefs, les baies et les cités reproduisent le même motif à chaque échelle.',
          children: [
            {
              id: 'fractal-geometry',
              code: '01.E.03.a',
              title: 'Géographie mandelbrotoïde 3D',
              titleEn: 'Mandelbrotian 3D Topography',
              description: 'Montagnes auto-similaires, criques fractales et complexes monocoques auto-répétés.',
              elements: ['reliefs récursifs', 'cristaux géants géométriques', 'canaux bifurqués infinis'],
              rules: [
                'Cohérence de l’échelle de zoom sans briser la navigation',
                'Lignes d’énergie se ramifiant selon la suite de Fibonacci',
                'Formes aérodynamiques épurées contrastant avec les arêtes mathématiques'
              ],
              masterPrompt: `Generate a complete fractal world in Certified Beyond 2126 visual language. Construct landscapes, architecture, ecosystems and geographic structures containing recursive patterns at multiple scales. Mountains resemble larger mountains, cities contain smaller versions of their own structural logic, and environments reveal nested spatial systems. Maintain coherent traversal despite recursive geometry. Use biomimetic monocoque forms, white ceramic, titanium, graphite, royal-blue energy and subtle violet dimensional effects.`
            }
          ]
        },
        {
          id: 'monde-multidim',
          code: '01.E.04',
          title: 'Monde multidimensionnel',
          titleEn: 'Multidimensional / Spatial Fold World',
          description: 'Espace replié contenant des portails d’orientation, des corridors non-euclidiens et des horizons croisés.',
          children: [
            {
              id: 'folded-dimension',
              code: '01.E.04.a',
              title: 'Espace à 4 dimensions projetées',
              titleEn: 'Projected 4D Spatial World',
              description: 'Des escaliers et des plaines qui s’intersectent sans collision physique via des phases quantiques.',
              elements: ['portails de phase', 'horizons croisés', 'chambres de tesseract', 'champs de glissement'],
              rules: [
                'Changement d’orientation spatiale selon le déplacement de l’observateur',
                'Accents violets intenses marquant les transitions de dimensions',
                'Structures monocoques blanches stables servant de repères cardinaux'
              ],
              masterPrompt: `Generate a complete multidimensional world in Certified Beyond 2126 style. Construct an explorable 3D environment containing spatial folds, impossible connections, overlapping dimensions, non-Euclidean corridors, portals and spaces whose apparent geometry changes according to the viewer's position. Maintain deliberate rules rather than random visual distortion. Use seamless monocoque architecture, biomimetic geometry, royal-blue dimensional interfaces and violet spatial anomalies.`
            }
          ]
        }
      ]
    },
    {
      id: 'cosmo-metaphysiques',
      code: '01.F',
      title: 'Mondes Métaphysiques & Oniriques',
      titleEn: 'Metaphysical & Dream Realms',
      families: [
        {
          id: 'monde-astral',
          code: '01.F.01',
          title: 'Monde astral',
          titleEn: 'Astral Realm',
          description: 'Environnement composé de paysages lumineux, d’énergie pure condensée et d’horizons astraux profonds.',
          children: [
            {
              id: 'astral-plane',
              code: '01.F.01.a',
              title: 'Plaines astrales luminescentes',
              titleEn: 'Luminescent Astral Planes',
              description: 'Océans d’énergie pure, nébuleuses au sol et architectures en céramique transluscide.',
              elements: ['îles d’énergie solidifiée', 'mers d’éther', 'aurores traversant le sol', 'temples de lumière'],
              rules: ['Matière se comportant comme de l’énergie condensée', 'Accents violets et bleus royaux', 'Navigation par impulsion mentale'],
              masterPrompt: `Generate a complete astral world in Certified Beyond 2126 visual language. Construct a non-material environment composed of luminous landscapes, floating structures, energy oceans, celestial entities, memory fragments and vast dimensional spaces. Physical matter should behave as condensed energy. Use deep atmospheric space, pearl-white structures, translucent materials, royal-blue energy pathways and violet dimensional illumination. Make the environment feel like a navigable realm rather than an abstract image.`
            }
          ]
        },
        {
          id: 'monde-onirique',
          code: '01.F.02',
          title: 'Monde onirique (Dream World)',
          titleEn: 'Dream World',
          description: 'Environnement fluide et surréaliste où la géographie se reconfigure selon la logique des rêves.',
          children: [
            {
              id: 'dream-surreal',
              code: '01.F.02.a',
              title: 'Royaume onirique plastique',
              titleEn: 'Plastic Dreamscape Realm',
              description: 'Pièces flottantes, horizons inversés doux, escaliers menant à des mers calmes et géométrie fluide.',
              elements: ['horizons flottants', 'bâtiments impossibles', 'miroirs d’eau sans fond', 'arches suspendues'],
              rules: ['Cohérence plastique malgré les paradoxes spatiaux', 'Surfaces blanches soyeuses', 'Éclairage d’aube perpétuelle'],
              masterPrompt: `Generate a complete dream world in Certified Beyond 2126 style. Construct a coherent but continuously surreal environment where architecture, geography and objects can transform according to symbolic logic. Create impossible buildings, fluid landscapes, floating rooms, recursive spaces and shifting horizons while maintaining a recognizable spatial grammar. Use soft white surfaces, translucent materials, royal-blue light and subtle violet dream phenomena.`
            }
          ]
        },
        {
          id: 'monde-emotionnel',
          code: '01.F.03',
          title: 'Monde émotionnel',
          titleEn: 'Emotion-Driven World',
          description: 'La météo, la topographie et la lumière réagissent en direct à l’état émotionnel dominant du lieu.',
          children: [
            {
              id: 'emotion-reactive',
              code: '01.F.03.a',
              title: 'Monde réactif émotionnel',
              titleEn: 'Emotionally Responsive World',
              description: 'Tempêtes calmes de clarté bleue lors de la sérénité, vagues d’améthyste lors de la transcendance.',
              elements: ['lacs sensibles', 'nuages chromatiques', 'façades architecturales empathiques', 'champs de résonance'],
              rules: ['Traduction tangible des états d’âme dans le climat', 'Couleurs dynamiques pilotées par capteurs'],
              masterPrompt: `Generate a complete emotion-driven world in Certified Beyond 2126 visual language. The geography, atmosphere, architecture and environmental behavior must respond to a dominant emotional state. Translate emotion into measurable environmental changes such as light, weather, terrain morphology, architecture, density and spatial openness. Maintain a coherent world simulation rather than merely applying an aesthetic filter.`
            }
          ]
        },
        {
          id: 'monde-conceptuel',
          code: '01.F.04',
          title: 'Monde conceptuel',
          titleEn: 'Conceptual World',
          description: 'Un monde incarnant une idée pure (le Temps, la Connaissance, l’Harmonie) sous forme de géographie explorable.',
          children: [
            {
              id: 'concept-manifest',
              code: '01.F.04.a',
              title: 'Manifestation spatiale d’un concept',
              titleEn: 'Spatial Manifestation of Ideas',
              description: 'Chaque colline, bâtiment et courant d’air découle rigoureusement de la règle philosophique choisie.',
              elements: ['monolithes de données', 'vallées de résonance', 'sabliers géologiques', 'sanctuaires de silence'],
              rules: ['Transposition de l’abstrait en relief tangible', 'Rigueur formelle Beyond 2126 absolue'],
              masterPrompt: `Generate a complete conceptual world in Certified Beyond 2126 style. The world must express the chosen concept through geography, architecture, environmental behavior, spatial topology, light, atmosphere and civilization. Avoid literal symbolism alone; transform the concept into the fundamental rules of the environment. Construct a navigable 3D reality whose physical appearance and behavior emerge from the chosen concept.`
            }
          ]
        }
      ]
    }
  ]
};
