import { CharacterRoot } from '../charactersTaxonomyTypes.js';

export const ARCHITECTURAL_CHARACTER_ROOT: CharacterRoot = {
  id: 'architectural',
  number: '04',
  code: 'ARCH-2126',
  title: 'Architectural',
  titleEn: 'Architectural & Monumental Beings',
  coreQuestion: 'Quelle échelle colossale, structurelle ou énergétique donne corps à cette entité monumentale ?',
  description: 'Colosses d’ingénierie, géants monolithiques, arches ambulantes, entités énergétiques de plasma et êtres à échelle planétaire.',
  color: 'purple',
  accentHex: '#8B5CF6',
  subCategories: [
    {
      id: 'arch-colosses-titans',
      code: '04.A',
      title: 'Colosses, Titans & Moissonneurs',
      titleEn: 'Titans, Colossi & World Harvesters',
      families: [
        {
          id: 'titans-terraformeurs-constructeurs',
          code: '04.A.01',
          title: 'Titans de Terraformation & Piliers Orbitaux',
          titleEn: 'Terraforming Titans & Orbital Pillars',
          description: 'Créatures-machines de taille monumentale (50m à 200m) dont chaque pas façonne la géographie des mondes.',
          characters: [
            {
              id: 'titan-constructeur-orion',
              code: '04.A.01.a',
              title: 'Titan Bâtisseur d’Arches Orion-X',
              titleEn: 'Orion-X Arch-Builder Titan',
              description: 'Colosse humanoïde de 85 mètres de haut conçu pour soulever des arches de cités et assembler des ascenseurs orbitaux.',
              morphology: 'Humanoïde titanesque de 85 m, proportions herculéennes majestueuses, épaules en forme de viaduc.',
              materialsAndSkin: 'Plaques d’armure massives en nano-béton blanc d’albâtre et membrures maîtresses en acier titane graphite.',
              limbsAndAppendages: 'Bras quadruples ou doubles colossaux avec grues magnétiques et projecteurs de plasma de fusion intégrés.',
              headSensorsFace: 'Tête monolithique encastrée dans le torse comme un bastion de forteresse avec trois rangées de baies optiques bleues.',
              clothingOrArmor: 'Superstructure architecturale avec passerelles d’inspection et hangars à navettes intégrés sur les épaules.',
              postureAndStance: 'Debout enjambant une chaîne de montagnes, soulevant une poutrelle orbitale de plusieurs kilomètres.',
              scaleHeight: '85 mètres de haut / 12 000 tonnes',
              behaviorAndRole: 'Érection des fondations de mégapoles, percement de tunnels transcontinentaux et amarrage d’astéroïdes.',
              beyond2126Rules: ['Échelle monumentale lisible', 'Esthétique de cathédrale high-tech blanche', 'Lumières de signalisation bleu roi'],
              masterPrompt: `An awe-inspiring 3D character entity in Certified Beyond 2126 design: Orion-X Arch-Builder Titan. A colossal 85-meter tall humanoid megastructure entity striding across a rugged planetary valley. Built from monumental pristine white nano-concrete monolith plates over dark graphite truss skeletons. Glowing rows of sapphire-blue optical observation portals across its fortified chest. Flying inspection shuttles hover around its shoulders like birds around a cathedral. Breathtaking sense of monumental scale and clean sci-fi architectural dignity.`
            },
            {
              id: 'moissonneur-asteroides-void',
              code: '04.A.01.b',
              title: 'Moissonneur d’Astéroïdes Cronos',
              titleEn: 'Cronos Deep-Void Asteroid Harvester',
              description: 'Entité colossale semi-animale semi-industrielle de 140 mètres dont le torse creux broie les métaux rares dans l’espace profond.',
              morphology: 'Silhouette colossale évoquant un scarabée dressé ou un titan minier de 140 m de haut.',
              materialsAndSkin: 'Blindage thermique blanc multicouche résistant aux impacts de micrométéorites et aux radiations cosmiques.',
              limbsAndAppendages: 'Pince de capture orbitale frontale de 50 mètres et bras de concassage laser pulsé.',
              headSensorsFace: 'Dôme d’observation panoramique à verrière bleu fumé surplombant la baie de fusion ventrale.',
              clothingOrArmor: 'Coque segmentée renforcée de contreforts géométriques à décrochements anguleux.',
              postureAndStance: 'En apesanteur, capturant un astéroïde incandescent entre ses pinces magnétiques antérieures.',
              scaleHeight: '140 m de long / 60 m d’envergure / 45 000 tonnes',
              behaviorAndRole: 'Extraction de platinoïdes et d’hélium-3 au cœur des ceintures de débris stellaires.',
              beyond2126Rules: ['Géométrie industrielle pure sans rouille chaotique', 'Contraste saisissant entre blanc et vide sidéral'],
              masterPrompt: `Epic 3D character render in Certified Beyond 2126 aesthetic: Cronos Deep-Void Asteroid Harvester. A monumental 140-meter tall space-dwelling industrial colossus floating among an asteroid field. Segmented pristine white heat-shield carapace with dark titanium reinforcement buttresses. Massive 50-meter magnetic capture arms holding a glowing mineral asteroid in front of an azure-blue ionization intake maw. Cinematic cosmic lighting, jaw-dropping scale.`
            }
          ]
        }
      ]
    },
    {
      id: 'arch-structures-ambulantes',
      code: '04.B',
      title: 'Architectures Vivantes & Structures Mobiles',
      titleEn: 'Living Architecture & Mobile Citadels',
      families: [
        {
          id: 'cites-nomades-ambulantes',
          code: '04.B.01',
          title: 'Cités Ambulantes & Tours Nomades',
          titleEn: 'Walking Citadels & Nomadic Towers',
          description: 'Bâtiments et sanctuaires complets dotés de jambes colossales ou de coussins gravitationnels pour migrer avec les saisons.',
          characters: [
            {
              id: 'tour-nomade-sentiente',
              code: '04.B.01.a',
              title: 'Sanctuaire Mobile de l’Aurore',
              titleEn: 'Dawn Pilgrim Mobile Sanctuary',
              description: 'Flèche architecturale de 110 mètres de haut marchant sur trois piliers articulés pour suivre l’aube perpétuelle.',
              morphology: 'Tour élancée tripode de 110 m, terminée par une flèche en cristal de quartz et céramique blanche.',
              materialsAndSkin: 'Façades en verre auto-nettoyant et céramique d’albâtre réflective, articulations tripodes en titane forgé.',
              limbsAndAppendages: 'Trois jambes télescopiques monumentales capables d’enjamber des ravins et d’amortir les secousses séismiques.',
              headSensorsFace: 'Belvédère sommital vitré abritant un observatoire astronomique à faisceau zénithal bleu.',
              clothingOrArmor: 'Jardins suspendus verticaux intégrés sous des dômes bioclimatiques transparents le long du fût de la tour.',
              postureAndStance: 'En déplacement solennel sur un désert de sel blanc au soleil levant, projetant une ombre majestueuse.',
              scaleHeight: '110 mètres de haut / 22 000 tonnes',
              behaviorAndRole: 'Refuge nomade spirituel et scientifique suivant en permanence la lumière solaire optimale.',
              beyond2126Rules: ['Lignes néo-gothiques et bauhaus épurées', 'Verre fumé et blanc neige', 'Faisceau bleu vertical'],
              masterPrompt: `Photorealistic 3D character asset in Certified Beyond 2126 design philosophy: Dawn Pilgrim Mobile Sanctuary. A majestic 110-meter tall tripod walking tower with soaring white ceramic and crystal facades. Three colossal articulating titanium pylons stride slowly and peacefully across a vast crystalline salt plain at dawn. Tiered vertical hanging biomes visible through curved glass galleries, capped by a brilliant vertical skyward royal-blue light beam. Stunning, poetic, transcendent.`
            }
          ]
        }
      ]
    },
    {
      id: 'arch-entites-energetiques',
      code: '04.C',
      title: 'Entités Énergétiques & Spectres Quantiques',
      titleEn: 'Pure Energy Entities & Quantum Phantoms',
      families: [
        {
          id: 'etres-plasma-gravitation',
          code: '04.C.01',
          title: 'Êtres de Plasma & Singularités Conscientes',
          titleEn: 'Plasma Beings & Conscious Singularities',
          description: 'Entités non-biologiques et sans enveloppe matérielle fixe, composées d’ondes scalaires et de champs gravitationnels.',
          characters: [
            {
              id: 'etre-plasma-stellaire',
              code: '04.C.01.a',
              title: 'Ambassadeur de Plasma Stellaire Sol-Prime',
              titleEn: 'Sol-Prime Stellar Plasma Envoy',
              description: 'Silhouette humanoïde flottante sculptée dans une lumière blanche solaire incandescente contenue par un harnais magnétique.',
              morphology: 'Silhouette humanoïde luminescente de 2,30 m en constante pulsation ondulatoire, sans organes internes.',
              materialsAndSkin: 'Corps de plasma blanc à 10 000 kelvins contenu dans un champ magnétique torique stable.',
              limbsAndAppendages: 'Bras et mains formés de filaments de plasma cohérent pouvant se densifier au contact.',
              headSensorsFace: 'Tête ovoïde couronnée d’arcs électriques doux, visage composé de trois points de singularité optique bleu royal.',
              clothingOrArmor: 'Trois anneaux de confinement gravitationnel en nano-céramique blanche en orbite libre autour de son torse et de ses chevilles.',
              postureAndStance: 'Lévitant à 1 mètre du sol, bras semi-ouverts dans une aura de chaleur douce et de réverbération bleue.',
              scaleHeight: '2,30 m / masse gravitationnelle variable',
              behaviorAndRole: 'Médiation avec les civilisations d’étoiles et équilibrage des champs magnétiques planétaires.',
              beyond2126Rules: ['Lumière blanche et bleue pure sans fumée ni flamme orangée classique', 'Anneaux de confinement blancs flottants'],
              masterPrompt: `3D character model in Certified Beyond 2126 philosophy: Sol-Prime Stellar Plasma Envoy. A 2.30m tall floating humanoid entity made of cohesive incandescent white solar plasma with deep royal-blue (#2563EB) energetic undertones. Bound harmoniously by three floating orbital white ceramic containment tori around the chest and limbs. Mesmerizing faceless light silhouette with three glowing blue optical singularity nodes. Pure, celestial, master-level sci-fi visual.`
            },
            {
              id: 'spectre-quantique-dimensionnel',
              code: '04.C.01.b',
              title: 'Spectre des Failles Quantiques Chronos',
              titleEn: 'Chronos Quantum Rift Spectre',
              description: 'Entité multidimensionnelle existant simultanément dans plusieurs fractions de seconde avec traînées d’échos temporels.',
              morphology: 'Humanoïde gracile de 2,00 m entouré de 5 répliques temporelles translucides en décalage de phase.',
              materialsAndSkin: 'Matière optique réfractive blanche comme du verre soufflé déviant la lumière ambiante en prismes bleus et violets.',
              limbsAndAppendages: 'Membres fins qui se dédoublent et se recombinent en permanence au rythme des secondes.',
              headSensorsFace: 'Visage lisse et mystérieux comme un masque d’argent liquide reflétant les réalités alternatives.',
              clothingOrArmor: 'Cape monocoque déstructurée en fragments flottants de graphène blanc retenus par résonance quantique.',
              postureAndStance: 'En suspension temporelle, un pied effleurant le sol, entouré de ses échos fantomatiques.',
              scaleHeight: '2,00 m / hors masse conventionnelle',
              behaviorAndRole: 'Sonde des probabilités d’avenir et réparation des paradoxes temporels locaux.',
              beyond2126Rules: ['Effet de réfraction prismatique de haute volée', 'Robe de fragments blancs lévitants', 'Élégance spectrale absolue'],
              masterPrompt: `A breath-taking 3D character asset in Certified Beyond 2126 language: Chronos Quantum Rift Spectre. A 2.00m ethereal humanoid figure made of clear refractive liquid silver-glass that casts subtle chromatic royal-blue and violet caustic ripples. Flanked by five semi-transparent phase-shifted temporal motion echoes. Wearing fragmented floating white graphene pauldrons and mantle suspended in mid-air around its shoulders. Mystical, hyper-futuristic, award-winning 3D art.`
            }
          ]
        }
      ]
    }
  ]
};
