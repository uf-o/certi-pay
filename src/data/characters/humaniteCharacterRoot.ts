import { CharacterRoot } from '../charactersTaxonomyTypes.js';

export const HUMANITE_CHARACTER_ROOT: CharacterRoot = {
  id: 'humanite',
  number: '01',
  code: 'HUM-2126',
  title: 'Humanité 2126',
  titleEn: 'Humanity 2126 & Post-Humans',
  coreQuestion: 'Quel type d’être humain, augmenté ou post-humain incarne ce personnage ?',
  description: 'Anatomie humaine de base : âges biologiques, morphologies, identités, corps augmentés, cyborgs, androïdes humanoïdes, variants génétiques et pionniers 2126.',
  color: 'blue',
  accentHex: '#2563EB',
  subCategories: [
    {
      id: 'hum-cyborgs',
      code: '01.A',
      title: 'Cyborgs & Humains Augmentés',
      titleEn: 'Cyborgs & Augmented Humans',
      families: [
        {
          id: 'cyborgs-exploration',
          code: '01.A.01',
          title: 'Cyborgs Explorateurs & Navigateurs',
          titleEn: 'Exploration & Navigator Cyborgs',
          description: 'Corps hybrides équipés pour les environnements hostiles, les plongées stellaires et la navigation gravitationnelle.',
          characters: [
            {
              id: 'cyborg-explorateur-spatial',
              code: '01.A.01.a',
              title: 'Explorateur Spatial Augmenté',
              titleEn: 'Augmented Deep-Space Scout',
              description: 'Humain longiligne doté d’implants neuronaux cervicaux et de bras cybernétiques en titane blanc.',
              morphology: 'Longiligne, athlétique, 1,92 m, centre de gravité équilibré pour micro-gravité.',
              materialsAndSkin: 'Peau synthétique bio-régénérée nacrée, alliages titane-céramique blancs, joints en graphite sombre.',
              limbsAndAppendages: 'Bras cybernétiques profilés à préhension magnétique, tendons en fibre de carbone.',
              headSensorsFace: 'Visage humain déterminé, regard à iris bleu photonique avec télémètre intégré, implant neural occipital discret.',
              clothingOrArmor: 'Combinaison seconde peau hermétique blanche Certified Beyond 2126 avec conduits royal-blue.',
              postureAndStance: 'Debout, équilibré, en observation attentive avec un scanner de terrain déployé.',
              scaleHeight: '1,92 m / 88 kg équivalent',
              behaviorAndRole: 'Reconnaissance planétaire autonome, analyse des anomalies physiques et prélèvement d’échantillons.',
              beyond2126Rules: [
                'Lignes monocoques pures sans câblage externe apparent',
                'Contraste net entre céramique blanche et graphite sombre',
                'Accents lumineux royal-blue #2563EB sur les jonctions d’implants'
              ],
              masterPrompt: `Generate a complete Certified Beyond 2126 3D character: an Augmented Deep-Space Scout from the Humanity 2126 archetype. The character has an elongated athletic humanoid anatomy standing 1.92m tall, featuring seamless pearl-white nano-ceramic cybernetic limbs, dark graphite joint couplings, and bioluminescent royal-blue (#2563EB) energy conduits flowing beneath synthetic dermal layers. The facial structure is serene and focused with dual-spectrum photonic blue irises and a discreet sub-occipital neural interface port. Wearing a form-fitting white monocoque compression suit with aerodynamic contours, smoked-glass telemetry wrist-display, and zero-drag magnetic boots. Standing in an alert exploratory stance. Render as an ultra-detailed, photorealistic full-body 3D character asset in the Certified Beyond 2126 design philosophy.`
            },
            {
              id: 'cyborg-neural-pilote',
              code: '01.A.01.b',
              title: 'Pilote Synaptique Haute Vitesse',
              titleEn: 'Synaptic High-G Pilot',
              description: 'Humain couplé directement aux ordinateurs de bord par un exosquelette neural cervical et dorsal.',
              morphology: 'Compact, musculature tonique dense, 1,76 m, posture réactive.',
              materialsAndSkin: 'Peau mate avec ports optiques dorés le long de la colonne vertébrale, coque crânienne polie.',
              limbsAndAppendages: 'Mains augmentées à rétroaction haptique milliseconde, jambes équipées de valves anti-G.',
              headSensorsFace: 'Visage concentré, visière holographique amovible en verre fumé, implants auditifs résonants.',
              clothingOrArmor: 'Combinaison de vol pressurisée blanche et graphite avec collerette d’ancrage cockpit.',
              postureAndStance: 'Assis ou debout prêt à la manœuvre, mains semi-flottantes en interaction avec des données.',
              scaleHeight: '1,76 m / 74 kg',
              behaviorAndRole: 'Pilotage synaptique instantané de chasseurs et navettes supraluminiques.',
              beyond2126Rules: [
                'Intégration anatomique totale des implants',
                'Finition lisse des armatures sans vis ni soudures visibles',
                'Conduits de données bleu roi le long de la colonne vertébrale'
              ],
              masterPrompt: `Generate a full-body 3D character in Certified Beyond 2126 aesthetic: a Synaptic High-G Pilot. Humanoid form with dense aerodynamic athletic physique, featuring an integrated spinal neural-harness made of polished white titanium and dark graphite. Dual photonic interface nodes at temples, smoked panoramic HUD glass visor retracting over calm, focused eyes. Dressed in a pressurized flight-suit of matte white nano-fabric with royal-blue acceleration fluid channels and magnetic interface gloves. Ready for high-velocity spacecraft maneuvering. Photorealistic, ultra-clean 3D character design.`
            },
            {
              id: 'cyborg-lourd-industriel',
              code: '01.A.01.c',
              title: 'Cyborg de Forage & Mégastructure',
              titleEn: 'Heavy Industrial Exo-Cyborg',
              description: 'Opérateur lourd dont le torse et les quatre membres sont renforcés par des actionneurs hydrauliques nano-céramiques.',
              morphology: 'Massif, large d’épaules, 2,08 m, ossature surdimensionnée renforcée au carbure de tungstène.',
              materialsAndSkin: 'Blindage nano-composite céramique blanche matifiée, renforts graphite anti-abrasion.',
              limbsAndAppendages: 'Bras quadruples ou surdimensionnés à couple extrême, pinces mécaniques rétractables.',
              headSensorsFace: 'Casque intégral à filtre géologique avec triple optique lidar bleue, mentonnière renforcée.',
              clothingOrArmor: 'Armure monocoque segmentée étanche résistante aux radiations et au vide spatial.',
              postureAndStance: 'Ancré solidement au sol en posture de force stable, prêt à manipuler des charges titanesques.',
              scaleHeight: '2,08 m / 185 kg équivalent',
              behaviorAndRole: 'Assemblage de structures orbitales, forage d’astéroïdes et maintenance en réacteurs à plasma.',
              beyond2126Rules: [
                'Massivité imposante tout en gardant une esthétique sculpturale propre',
                'Aucune salissure chaotique, patine d’usure contrôlée de précision',
                'Voyants de charge énergétique bleu roi vifs'
              ],
              masterPrompt: `Generate a full-body 3D character asset in Certified Beyond 2126 aesthetic: a Heavy Industrial Exo-Cyborg. Massive 2.08m tall humanoid industrial pioneer with reinforced nano-composite matte-white armor plating and dark graphite hydraulic joints. Multi-axis heavy manipulation arms, reinforced magnetic stabilization boots, and an integrated geometric white helm with triple blue LiDAR sensor apertures. The silhouette conveys immense torque and structural authority while adhering strictly to high-end aerodynamic monocoque minimalism. Photorealistic 8K render.`
            }
          ]
        },
        {
          id: 'cyborgs-tactiques',
          code: '01.A.02',
          title: 'Gardiens & Sentinelles Bio-Augmentés',
          titleEn: 'Bio-Augmented Sentinels & Guardians',
          description: 'Unités de protection planétaire, gardes d’honneur de cités orbitales et sentinelles à perception augmentée.',
          characters: [
            {
              id: 'sentinelle-bio-augmentee',
              code: '01.A.02.a',
              title: 'Sentinelle de Sécurité Orbitale',
              titleEn: 'Orbital Security Sentinel',
              description: 'Protecteur agile équipé de capteurs quantiques et d’un blindage cinétique fluide à absorption d’énergie.',
              morphology: 'Athlétique gracile, 1,88 m, réflexes cinétiques supranormaux.',
              materialsAndSkin: 'Armure souple en tissage graphène blanc, renforts pectoraux et fémoraux en titane brossé.',
              limbsAndAppendages: 'Jambes profilées pour des bonds prodigieux, gantelets à impulsion répulsive.',
              headSensorsFace: 'Masque facial lisse blanc sans bouche avec bandeau optique bleu roi à balayage continu.',
              clothingOrArmor: 'Tenue de patrouille hermétique avec capuchon modulaire rigide et épaulettes effilées.',
              postureAndStance: 'En équilibre dynamique sur un promontoire d’observation, prêt au jaillissement.',
              scaleHeight: '1,88 m / 82 kg',
              behaviorAndRole: 'Surveillance de périmètres diplomatiques et interception non létale d’incursions.',
              beyond2126Rules: ['Silhouette féline et épurée', 'Visière monolithique sans fente visible', 'Lueurs bleues pulsées à faible fréquence'],
              masterPrompt: `A 3D character model in Certified Beyond 2126 style: Orbital Security Sentinel. Tall 1.88m agile athletic guardian wearing seamless white graphene body-armor with sculpted chest plates and dark graphite kinetic actuators. Sleek faceless white aerodynamic helmet adorned with a single horizontal royal-blue optical scanning band (#2563EB). Standing poised in an alert tactical stance. Immaculate, minimal, high-tech luxury aesthetic.`
            },
            {
              id: 'medecin-chirurgien-neural',
              code: '01.A.02.b',
              title: 'Chirurgien Neural de Pointe',
              titleEn: 'Advanced Neural Neurosurgeon',
              description: 'Praticien d’élite dont les dix doigts se divisent en micro-instruments submillimétriques à guidage laser.',
              morphology: 'Calme, svelte, 1,80 m, gestes d’une stabilité absolue sans micro-tremblement.',
              materialsAndSkin: 'Peau claire soignée, cheveux gominés impeccables, mains cybernétiques blanches en céramique médicale.',
              limbsAndAppendages: 'Doigts télescopiques équipés d’émetteurs de bio-suture et de bistouris à résonance harmonique.',
              headSensorsFace: 'Monocle chirurgical rétractable à grossissement cellulaire au niveau de l’œil droit.',
              clothingOrArmor: 'Tunique médicale immaculée Certified Beyond 2126 avec col asymétrique et tablier stérile magnétique.',
              postureAndStance: 'Debout au-dessus d’une table d’opération invisible, mains levées prêtes à l’incision.',
              scaleHeight: '1,80 m / 70 kg',
              behaviorAndRole: 'Greffe de noyaux synaptiques, régénération de tissus cérébraux et programmation bio-organique.',
              beyond2126Rules: ['Blancheur clinique absolue', 'Zéro câble ni connecteur métallique brut', 'Aura bleue apaisante'],
              masterPrompt: `3D character model in Certified Beyond 2126 aesthetic: an Advanced Neural Neurosurgeon. Svelte 1.80m tall human surgeon with focused contemplative eyes and an integrated micro-magnification optical lens over the right eye. Both hands are ultra-delicate white nano-ceramic surgical cyber-manipulators with laser micro-tips. Wearing an immaculate, sterile white asymmetric lab tunic with seamless magnetic fasteners and royal-blue accents. Cinematic clinical lighting, masterpiece quality.`
            }
          ]
        }
      ]
    },
    {
      id: 'hum-androides',
      code: '01.B',
      title: 'Androïdes Humanoïdes & Synthétiques',
      titleEn: 'Synthetic Androids & Humanoids',
      families: [
        {
          id: 'androides-sociaux-ambassadeurs',
          code: '01.B.01',
          title: 'Ambassadeurs, Diplomates & Médiateurs',
          titleEn: 'Diplomatic Envoys & Social Synthetics',
          description: 'Entités synthétiques créées à l’image d’une humanité idéale pour la négociation, l’art et l’accueil interstellaire.',
          characters: [
            {
              id: 'androide-diplomate-sovereign',
              code: '01.B.01.a',
              title: 'Médiateur Synthétique Souverain',
              titleEn: 'Sovereign Synthetic Envoy',
              description: 'Androïde humanoïde à la prestance majestueuse, silhouette sculpturale immaculée et expression bienveillante.',
              morphology: 'Élancé, gracieux, proportions dorées parfaites, 1,85 m.',
              materialsAndSkin: 'Épiderme en silicone d’albâtre opalescent, ossature interne en titane aérospatial poli.',
              limbsAndAppendages: 'Doigts longs et précis, mouvements d’une fluidité sans saccade ni bruit moteur.',
              headSensorsFace: 'Visage d’une beauté classique intemporelle, paupières fines, regard profond à reflets violets dimensionnels.',
              clothingOrArmor: 'Toge-manteau fluide monocoque blanc cassé à drapé biomimétique avec revers en graphite et liserés bleu roi.',
              postureAndStance: 'Debout avec élégance solennelle, une main ouverte en geste d’accueil diplomatique.',
              scaleHeight: '1,85 m / 80 kg synthétique',
              behaviorAndRole: 'Négociation de traités interstellaires, médiation de crise et synthèse des volontés collectives.',
              beyond2126Rules: [
                'Finition d’orfèvrerie suprême, pureté des formes sans aucune agressivité',
                'Drapés textiles intelligents à mémoire de forme',
                'Éclairage d’aura douce bleu roi et violette'
              ],
              masterPrompt: `Generate a complete full-body 3D character asset in Certified Beyond 2126 design language: a Sovereign Synthetic Envoy android. Standing 1.85m with idealized, graceful humanoid golden-ratio proportions. Opalescent alabaster-silicone skin, serene timeless facial architecture, and deep violet-flecked synthetic eyes. Dressed in an architectural fluid monocoque coat-mantle of pearl-white and smoked graphite with royal-blue #2563EB edge illumination. Poised in an elegant, dignified diplomatic welcoming gesture. Clean, minimal, sophisticated cinematic 3D character sculpture.`
            },
            {
              id: 'androide-muse-polymath',
              code: '01.B.01.b',
              title: 'Artiste & Polymath Synthétique',
              titleEn: 'Polymathic Synthetica Muse',
              description: 'Androïde féminin androgyne conçu pour l’improvisation symphonique et la sculpture spatiale.',
              morphology: 'Danseur gracile, silhouette légère et aérienne, 1,75 m.',
              materialsAndSkin: 'Peau nacrée semi-translucide laissant deviner un réseau neuronal prismatique lumineux.',
              limbsAndAppendages: 'Membres fins d’une agilité extrême capables de rotations articulaires à 360 degrés.',
              headSensorsFace: 'Traits sculptés ultra-doux, chevelure composée de filaments de fibre optique bleue flottants.',
              clothingOrArmor: 'Voile monocoque transparent amovible et corset articulé blanc titane.',
              postureAndStance: 'En suspension ou posture de danse classique contemporaine.',
              scaleHeight: '1,75 m / 58 kg',
              behaviorAndRole: 'Génération en temps réel de formes artistiques, de musique modulaire et de poésie sensorielle.',
              beyond2126Rules: ['Translucidité luminescente subtile', 'Fibre optique fluide', 'Élégance chorégraphique'],
              masterPrompt: `Certified Beyond 2126 3D character asset: Polymathic Synthetica Muse. Graceful androgynous 1.75m synthetic android dancer with translucent opalescent pearl skin revealing subtle prismatic neural light pathways underneath. Sculpted angelic face framed by floating luminous royal-blue optical fiber locks. Wearing a flowing architectural titanium-white segmented bodice with gossamer transparent nanofiber drapes. Poised in mid-air choreography. Ethereal, clean, museum-grade 3D model.`
            },
            {
              id: 'androide-archivist-omniscience',
              code: '01.B.01.c',
              title: 'Archiviste Quantique Planétaire',
              titleEn: 'Planetary Quantum Archivist',
              description: 'Androïde méditatif conservant la mémoire collective des civilisations dans des mémoires de cristal.',
              morphology: 'Stature droite et posée, 1,82 m, allure de philosophe intemporel.',
              materialsAndSkin: 'Finition en céramique mate noir graphite et blanc marbré, reflets métalliques cuivrés.',
              limbsAndAppendages: 'Avant-bras intégrant des compartiments de lecture de cartouches mémorielles cristallines.',
              headSensorsFace: 'Visage paisible aux yeux fermés méditatifs, récepteur sensoriel frontal holographique.',
              clothingOrArmor: 'Robe longue monocoque à pans géométriques rigides Certified Beyond 2126.',
              postureAndStance: 'Assis en tailleur lévitant ou debout solennel, tenant un cube de données bleu luminescent.',
              scaleHeight: '1,82 m / 78 kg',
              behaviorAndRole: 'Sauvegarde immuable de l’histoire des mondes, analyse comparative des lois et cultures.',
              beyond2126Rules: ['Sérénité absolue', 'Rigidité géométrique des textiles', 'Cube mémoriel bleu éclatant'],
              masterPrompt: `A photorealistic 3D character render in Certified Beyond 2126 style: Planetary Quantum Archivist. 1.82m serene android philosopher with matte graphite and white marbled ceramic skin, closed contemplative eyes with an active forehead quantum crystalline scanner. Dressed in rigid geometric architectural robes of white nano-canvas with sharp royal-blue piping. Gently levitating with palms cradling a glowing cobalt-blue holographic hypercube. Majestic, intellectual, transcendent character creation.`
            }
          ]
        }
      ]
    },
    {
      id: 'hum-clones-variants',
      code: '01.C',
      title: 'Clones, Post-Humains & Adaptatifs',
      titleEn: 'Clones, Post-Humans & Adaptive Genotypes',
      families: [
        {
          id: 'variants-biologiques-optimises',
          code: '01.C.01',
          title: 'Organismes Post-Humains Adaptés',
          titleEn: 'Adapted Post-Human Organisms',
          description: 'Humains génétiquement modifiés pour vivre sous fortes gravités, atmosphères denses ou milieux aquatiques.',
          characters: [
            {
              id: 'posthumain-zero-gravity',
              code: '01.C.01.a',
              title: 'Humain Zéro-Gravité (Proportions Allongées)',
              titleEn: 'Zero-G Longiligne Post-Human',
              description: 'Être humain né en orbite profonde, corps étiré aux proportions fascinantes et doigts de pieds préhensiles.',
              morphology: 'Proportions très allongées, 2,15 m, cage thoracique étroite, membres fuselés.',
              materialsAndSkin: 'Peau soyeuse sans pilosité, teint pâle irisé, yeux élargis adaptés aux éclairages d’habitats.',
              limbsAndAppendages: 'Bras longs, pieds préhensiles à phalanges mobiles permettant l’ancrage sans gravité.',
              headSensorsFace: 'Visage doux et expressif, pupilles élargies réceptives aux faibles luminosités spatiales.',
              clothingOrArmor: 'Combi-harnais minimaliste blanche à sangles magnétiques ultra-légères Certified.',
              postureAndStance: 'En flottaison courbée naturelle, bras légèrement écartés dans une dynamique de nage spatiale.',
              scaleHeight: '2,15 m / 65 kg',
              behaviorAndRole: 'Maintenance et vie quotidienne dans les stations orbitales sans pesanteur artificielle.',
              beyond2126Rules: ['Morphologie non-standard réaliste', 'Harnais technique minimaliste', 'Légèreté visuelle maximale'],
              masterPrompt: `Full body 3D character in Certified Beyond 2126 design system: Zero-G Longiligne Post-Human. An elongated 2.15m tall orbit-born human with slender limbs, prehensile feet with elongated grasping toes, and narrow ribcage. Pale opalescent skin with large dark serene eyes adapted to orbital interior illumination. Wearing a minimalist white aerodynamic elastic body harness with royal-blue magnetic lock points. Floating gracefully in a weightless zero-gravity posture. Elegant, futuristic, anatomically plausible masterwork.`
            },
            {
              id: 'clone-optimise-command',
              code: '01.C.01.b',
              title: 'Officier Clone de Synthèse',
              titleEn: 'Synthesis Clone Commander',
              description: 'Individu issu d’une lignée génomique optimisée pour l’endurance cognitive, le calme et la décision rapide.',
              morphology: 'Athlétique symétrique parfait, 1,84 m, densité musculaire et osseuse optimale.',
              materialsAndSkin: 'Peau hâlée uniforme, cicatrice d’ancrage neural propre sur la tempe gauche.',
              limbsAndAppendages: 'Membres naturels impeccables à réflexes moteurs amplifiés par cocktail endocrinien synthétique.',
              headSensorsFace: 'Regard perçant ambré, mâchoire carrée sculptée, cheveux courts coupés au laser.',
              clothingOrArmor: 'Veste de commandement monocoque blanche cintrée à épaulettes franches, pantalon d’intervention graphite.',
              postureAndStance: 'Garde-à-vous détendu d’autorité naturelle, bras croisés ou mains derrière le dos.',
              scaleHeight: '1,84 m / 83 kg',
              behaviorAndRole: 'Commandement de flottes d’exploration et coordination des opérations d’atterrissage.',
              beyond2126Rules: ['Symétrie faciale remarquable', 'Tenue de commandement impeccable', 'Insigne Certified Beyond 2126 en relief'],
              masterPrompt: `Photorealistic 3D character render in Certified Beyond 2126 style: Synthesis Clone Commander. Impeccably symmetrical 1.84m athletic post-human officer with calm authoritative amber eyes and crisp laser-trimmed dark hair. Dressed in a sharply tailored white monocoque naval command tunic with structured shoulders, graphite officer slacks, and a discreet royal-blue breast insignia. Standing in an authoritative resting posture. Clean lines, military discipline, sublime sci-fi realism.`
            },
            {
              id: 'humain-amphibie-abyssal',
              code: '01.C.01.c',
              title: 'Pionnier Océanique Biomodifié',
              titleEn: 'Bio-Modified Oceanic Pioneer',
              description: 'Post-humain doté de branchies latérales micro-lamellaires et d’une peau hydrophobe perlée.',
              morphology: 'Hydrodynamique, torse puissant, 1,86 m, mains et pieds légèrement palmés.',
              materialsAndSkin: 'Épiderme teinté de reflets turquoise et argentés, branchies cervicales carénées.',
              limbsAndAppendages: 'Membres fuselés avec voiles natatoires rétractables le long des avant-bras.',
              headSensorsFace: 'Visière subaquatique intégrée protégeant de la pression des fosses, membrane nictitante aux yeux.',
              clothingOrArmor: 'Combinaison de plongée hyperbare blanche et bleu saphir à régulation de pression osmotique.',
              postureAndStance: 'Accroupi en équilibre comme sur un récif submergé, prêt à plonger.',
              scaleHeight: '1,86 m / 85 kg',
              behaviorAndRole: 'Exploration des cités sous-marines et extraction minière en haute mer.',
              beyond2126Rules: ['Détails aquatiques biomimétiques intégrés avec pureté', 'Aucune bavure organique disgracieuse'],
              masterPrompt: `3D character model in Certified Beyond 2126 language: Bio-Modified Oceanic Pioneer. 1.86m tall hydrodynamic human adapted for extreme oceanic depth. Silver-turquoise iridescent skin, aerodynamic neck gill-vents with white ceramic protection slats, and nictitating eye lenses. Clad in a pressurized white and deep royal-blue hydrodynamic diving skinsuit with flush magnetic gear clamps. Poised in a ready aquatic crouch. Stunning, cinematic 3D realism.`
            }
          ]
        }
      ]
    },
    {
      id: 'hum-archetypes-metiers',
      code: '01.D',
      title: 'Métiers, Pionniers & Bâtisseurs',
      titleEn: 'Professions, Pioneers & Builders',
      families: [
        {
          id: 'metiers-de-demain',
          code: '01.D.01',
          title: 'Spécialistes, Architectes & Terraformeurs',
          titleEn: 'Specialists, Architects & Terrabuilders',
          description: 'L’élite opérationnelle qui bâtit les arches spatiales, régule les atmosphères et code les réseaux stellaires.',
          characters: [
            {
              id: 'chercheuse-biosphere-lead',
              code: '01.D.01.a',
              title: 'Directrice de Synthèse Biosphérique',
              titleEn: 'Biospheric Synthesis Director',
              description: 'Femme scientifique adulte, regard vif et perçant, munie de lunettes de réalité optique et blouse modulaire.',
              morphology: 'Mince, posture droite et énergique, 1,72 m.',
              materialsAndSkin: 'Peau naturelle satinée, cheveux courts sculptés asymétriques argentés.',
              limbsAndAppendages: 'Bras naturels avec implants de diagnostic cutané sur les avant-bras.',
              headSensorsFace: 'Traits expressifs et concentrés, lunettes optiques fines en titane blanc avec affichage rétinien.',
              clothingOrArmor: 'Blouse monocoque courte blanc titane avec poches magnétiques scellées et pantalon technique en fibre nano-soie.',
              postureAndStance: 'En marche, consultant un prisme holographique flottant d’écosystème planétaire.',
              scaleHeight: '1,72 m / 62 kg',
              behaviorAndRole: 'Gestion de l’équilibre environnemental et de la terraformation de mondes vierges.',
              beyond2126Rules: ['Tenue technique épurée, absence de boutons traditionnels', 'Lignes fluides et ergonomie utilitaire poussée'],
              masterPrompt: `Generate a Certified Beyond 2126 3D character: a Biospheric Synthesis Director. An adult human woman with sharp focused features, silver sculpted asymmetric hair, and minimalist titanium-white optical sensor spectacles. Wearing an advanced clean white laboratory coat with monocoque magnetic seals, dark graphite tailored trousers, and seamless boots. Manipulating an interactive royal-blue holographic planetary biome globe hovering above her palms. Masterful lighting, clinical elegance, photorealistic full-body 3D render.`
            },
            {
              id: 'architecte-megastructures',
              code: '01.D.01.b',
              title: 'Architecte de Sphères & Mégastructures',
              titleEn: 'Megastructure Cosmic Architect',
              description: 'Concepteur en chef de mondes-anneaux et d’ascenseurs spatiaux, vêtu d’une tenue modulaire architecturale.',
              morphology: 'Grand, longiligne, 1,90 m, regard visionnaire contemplant l’infini.',
              materialsAndSkin: 'Peau ébène riche, crâne rasé poli avec fines gravures de circuits dorés sur les tempes.',
              limbsAndAppendages: 'Mains longues de dessinateur équipées de pointes de traçage laser millimétriques.',
              headSensorsFace: 'Visière holographique panoramique semi-transparente affichant des vecteurs structurels.',
              clothingOrArmor: 'Long manteau blanc d’inspiration néo-bauhaus à coupe géométrique affûtée et doublure bleue.',
              postureAndStance: 'En contre-plongée, esquissant une structure monumentale dans l’air avec ses mains.',
              scaleHeight: '1,90 m / 81 kg',
              behaviorAndRole: 'Dessin et validation physique des structures habitées les plus gigantesques du cosmos.',
              beyond2126Rules: ['Élégance vestimentaire sculpturale', 'Vecteurs laser bleus précis', 'Prestance magistrale'],
              masterPrompt: `Ultra-high-end 3D character model in Certified Beyond 2126 aesthetic: Megastructure Cosmic Architect. 1.90m tall Black male visionary architect with rich dark skin, clean shaven head with hairline gold circuitry accents, and a panoramic floating semi-transparent blue drafting visor. Wearing an architectural long white trenchcoat with razor-sharp geometric cuts, charcoal slacks, and magnetic drafting styluses at fingertips. Generating a floating blue holographic space-elevator blueprint in mid-air. Stunning, inspirational full-body sculpture.`
            },
            {
              id: 'specialiste-cybersecurite-flux',
              code: '01.D.01.c',
              title: 'Sentinelle des Flux & Cybersécurité',
              titleEn: 'Cyber-Stream Quantum Warden',
              description: 'Opérateur furtif spécialisé dans la défense des réseaux d’hyper-communication et des banques mémorielles.',
              morphology: 'Compact, vif, 1,74 m, posture féline prête à l’esquive.',
              materialsAndSkin: 'Peau mate, tatouages de nanoparticules sous-cutanées réagissant à la présence de flux de données.',
              limbsAndAppendages: 'Avant-bras équipés de cartes d’intrusion quantique et d’inhibiteurs d’ondes scalaires.',
              headSensorsFace: 'Casque furtif modulable blanc avec écran optique noir miroir sans reflet.',
              clothingOrArmor: 'Veste à capuche technique étanche en tissu d’occultation radar blanc cassé et gris ardoise.',
              postureAndStance: 'En appui sur un genou, une main au sol déployant un bouclier cryptographique.',
              scaleHeight: '1,74 m / 68 kg',
              behaviorAndRole: 'Interception des anomalies dans les canaux stellaires et protection des données vitales.',
              beyond2126Rules: ['Furtivité high-tech sans agressivité', 'Capuche monocoque rigide', 'Touches de bleu électrique vif'],
              masterPrompt: `3D character model in Certified Beyond 2126 design style: Cyber-Stream Quantum Warden. Agile 1.74m operative in a crouched tactical pose. Clad in a structured hooded white and dark slate stealth parka crafted from anti-radar nano-fabric, paired with mirrored black faceguard displaying faint blue data cascading glyphs. Sub-dermal blue circuit luminescence running along the fingers as they interact with a ground-projected holographic firewall. Crisp, cutting-edge, cinematic visual.`
            }
          ]
        }
      ]
    }
  ]
};
