import { CharacterRoot } from '../charactersTaxonomyTypes.js';

export const BIOMIMICRY_CHARACTER_ROOT: CharacterRoot = {
  id: 'biomimicry',
  number: '02',
  code: 'BIO-2126',
  title: 'Biomimicry',
  titleEn: 'Biomimicry & Living Organisms',
  coreQuestion: 'Quelle forme vivante (animale, marine, aviaire, végétale ou mythique) fonde la morphologie de ce personnage ?',
  description: 'Anatomie animale, marine, insectes, créatures mythologiques, chimères synthétiques, plantes conscientes et entités écosystémiques.',
  color: 'emerald',
  accentHex: '#10B981',
  subCategories: [
    {
      id: 'bio-mammiferes-hybrides',
      code: '02.A',
      title: 'Mammifères & Prédateurs Bio-Mécaniques',
      titleEn: 'Biomechanical Mammals & Apex Organisms',
      families: [
        {
          id: 'felins-canides-chasseurs',
          code: '02.A.01',
          title: 'Félins & Canidés Cybersynthétiques',
          titleEn: 'Cybersynthetic Felines & Canines',
          description: 'Quadrupèdes biomimétiques dotés de squelettes en titane, muscles en polymères électro-actifs et sens augmentés.',
          characters: [
            {
              id: 'panthere-spectrale-bio',
              code: '02.A.01.a',
              title: 'Panthère Furtive d’Intervention',
              titleEn: 'Spectra-Stealth Biopanther',
              description: 'Félin quadrupède biomécanique à la musculature synthétique souple, carrosserie céramique blanche mate et coussinets silencieux.',
              morphology: 'Quadrupède félin athlétique de 2,40 m de long avec queue stabilisatrice vectorielle.',
              materialsAndSkin: 'Coque extérieure monocoque en céramique composite blanche, sous-couche musculaire noire en nanotubes de carbone.',
              limbsAndAppendages: 'Pattes à griffes rétractables magnétiques, jarrets à ressorts gravitationnels pour des bonds de 15 mètres.',
              headSensorsFace: 'Tête profilée aux yeux à prismes optiques bleus (#2563EB), ouïe lidar intégrée dans des oreilles aérodynamiques.',
              clothingOrArmor: 'Blindage monocoque dorsal lisse sans aspérités, harnais de communication intégré dans la nuque.',
              postureAndStance: 'En position d’affût basse, muscles tendus prêts à la détente, queue ondulant en équilibre.',
              scaleHeight: '0,95 m au garrot / 2,40 m de long / 160 kg',
              behaviorAndRole: 'Poursuite rapide, traque en milieu hostile et patrouille périmétrique silencieuse.',
              beyond2126Rules: ['Lignes fluides aérodynamiques félines', 'Zéro câble apparent', 'Lueurs bleu royal dans les yeux et la gorge'],
              masterPrompt: `A magnificent 3D character creature in Certified Beyond 2126 aesthetic: Spectra-Stealth Biopanther. An imposing 2.40m long sleek biomechanical panther creature sculpted with pearl-white nano-ceramic monocoque shell armor over dark graphite electro-active muscle fibers. Retractable magnetic claws, aerodynamic tail with vector thrust vanes, and glowing royal-blue (#2563EB) prism optics. Stalking silently in a low predatory prowl on a reflective white pedestal. Seamless luxury sci-fi creature design.`
            },
            {
              id: 'loup-boreal-sentinelle',
              code: '02.A.01.b',
              title: 'Loup Boréal Sentinelle',
              titleEn: 'Boreal Wolf Sentinel',
              description: 'Canidé cybernétique adapté aux toundras polaires et aux surfaces glacées des lunes stellaires.',
              morphology: 'Quadrupède robuste et puissant, 1,10 m au garrot, allure fière et vigilante.',
              materialsAndSkin: 'Fourrure synthétique isolante en microfibres blanches thermorégulées et plaques de titane givré.',
              limbsAndAppendages: 'Pattes larges à crampons rétractables en carbure de bore pour adhérence sur glace vive.',
              headSensorsFace: 'Museau effilé intégrant un chromatographe atmosphérique, yeux bleus azur à vision thermique.',
              clothingOrArmor: 'Collier rigide à balise de synchronisation de meute, plastron thoracique d’absorption des chocs.',
              postureAndStance: 'Debout sur un promontoire gelé, tête haute scrutant l’horizon polaire.',
              scaleHeight: '1,10 m au garrot / 1,80 m de long / 125 kg',
              behaviorAndRole: 'Reconnaissance en meute coordonnée par réseau mesh et secours en zones d’avalanche.',
              beyond2126Rules: ['Combinaison harmonieuse de texture fibreuse et de coques dures', 'Esthétique arctique noble'],
              masterPrompt: `Masterpiece 3D character asset in Certified Beyond 2126 design: Boreal Wolf Sentinel. Powerful 1.10m shoulder-height robotic cyber-wolf with layered matte white thermal-fiber fur and frosted white titanium carapace plates. Piercing royal-blue thermal sensor optics and a sleek integrated communications gorget. Standing proudly in a howling or scanning stance atop a crystalline glacier ridge. Majestic, intelligent, photorealistic 8K render.`
            }
          ]
        },
        {
          id: 'cetaces-geants-marins',
          code: '02.A.02',
          title: 'Cétacés & Gigantofaune Marine',
          titleEn: 'Cetaceans & Marine Megafauna',
          description: 'Créatures monumentales océaniques et atmosphériques évoluant dans les mers profondes et les océans de nuages.',
          characters: [
            {
              id: 'baleine-nuageuse-leviaton',
              code: '02.A.02.a',
              title: 'Léviathan Aérien Atmosphérique',
              titleEn: 'Atmospheric Cloud Leviathan',
              description: 'Créature monumentale inspirée de la baleine à bosse, glissant sans bruit dans les couches denses de gaz des planètes géantes.',
              morphology: 'Corps cétacé gigantesque de 45 mètres, nageoires pectorales transformées en ailes portantes.',
              materialsAndSkin: 'Peau lisse d’albâtre nacré perlée d’aérogel hydrophobe, lignes de flottaison bleu royal luminescentes.',
              limbsAndAppendages: 'Ailerons pectoraux ondulants à articulation continue, évent supérieur à propulsion par rejet de gaz ionisé.',
              headSensorsFace: 'Tête colossale avec réseau de capteurs sonars holographiques sous la mâchoire inférieure.',
              clothingOrArmor: 'Carène céramique protectrice sur le dos servant de plateforme d’amarrage pour micro-drones explorateurs.',
              postureAndStance: 'En glisse majestueuse en apesanteur dans une mer de brume dorée.',
              scaleHeight: '45 mètres d’envergure / 85 tonnes',
              behaviorAndRole: 'Filtrage des gaz rares dans la haute atmosphère et balise météorologique vivante.',
              beyond2126Rules: ['Grâce monumentale fluide', 'Lignes de lumière bleue suivant les sillons ventraux', 'Finition immaculée'],
              masterPrompt: `3D character entity in Certified Beyond 2126 philosophy: Atmospheric Cloud Leviathan. A colossal 45-meter long whale-inspired aerospace organism gliding through layered ivory cloudscapes. Pearl-white aerogel skin with glowing royal-blue bioluminescent vent groves along its sleek underbelly. Hydrodynamic flippers re-engineered as majestic glider wings with a smooth white ceramic dorsal sensor crest. Epic, awe-inspiring, museum-grade sculptural rendering.`
            }
          ]
        }
      ]
    },
    {
      id: 'bio-rapaces-aviaires',
      code: '02.B',
      title: 'Rapaces, Oiseaux & Créatures Ailées',
      titleEn: 'Avian Raptors & Winged Organisms',
      families: [
        {
          id: 'rapaces-drones-biologiques',
          code: '02.B.01',
          title: 'Rapaces Célestes & Faucons Vectoriels',
          titleEn: 'Celestial Raptors & Vector Falcons',
          description: 'Organismes aviaires bio-synthétiques alliant l’agilité instinctive des faucons aux tuyères de vectorisation de poussée.',
          characters: [
            {
              id: 'faucon-vectoriel-pionnier',
              code: '02.B.01.a',
              title: 'Faucon de Reconnaissance Stratosphérique',
              titleEn: 'Stratospheric Vector Falcon',
              description: 'Oiseau de proie biomécanique ultra-rapide capable d’atteindre Mach 3 en piqué stratosphérique.',
              morphology: 'Aviaire effilé, 2,20 m d’envergure, arêtes tranchantes aérodynamiques.',
              materialsAndSkin: 'Plumes rigides en feuille de graphène blanc pur, structure osseuse creuse en titane-carbone.',
              limbsAndAppendages: 'Ailes à géométrie variable à micro-volets magnétiques, serres d’accrochage en alliage diamanté.',
              headSensorsFace: 'Tête sculpturale carénée, bec acéré en céramique sombre, vision télescopique binoculaire à capteur bleu.',
              clothingOrArmor: 'Fuselage dorsal monocoque avec micro-entrées d’air pour statoréacteur de vitesse terminale.',
              postureAndStance: 'Ailes déployées en piqué foudroyant ou perché immobile sur un mât d’antenne orbitale.',
              scaleHeight: '2,20 m d’envergure / 14 kg',
              behaviorAndRole: 'Interception de micro-météorites, relais de télécommunication à longue portée et vigie céleste.',
              beyond2126Rules: ['Lignes de fuite hyper-tendues', 'Plumage géométrique monobloc sans désordre', 'Lueur bleu roi au niveau des tuyères'],
              masterPrompt: `Certified Beyond 2126 3D character asset: Stratospheric Vector Falcon. Sleek 2.20m wingspan biomechanical raptor bird with layered white graphene wing-feathers cut like razor-sharp aero-blades. Polished dark graphite talons, seamless white ceramic cranial cowl with brilliant sapphire-blue targeting optic. Captured banking sharply through an azure sky at supersonic speed with faint blue ion trails. Masterpiece 3D avian model.`
            },
            {
              id: 'chouette-spectrale-nocturne',
              code: '02.B.01.b',
              title: 'Chouette Spectrale d’Observation Furtive',
              titleEn: 'Nocturnal Spectral Owl',
              description: 'Créature nocturne synthétique aux ailes silencieuses à annulation acoustique active.',
              morphology: 'Silhouette compacte et silencieuse, 1,60 m d’envergure, tête rotative à 270 degrés.',
              materialsAndSkin: 'Duvet synthétique d’insonorisation nano-texturé gris perle et blanc, plastron blanc nacré.',
              limbsAndAppendages: 'Serres amorties recouvertes de gel de silicone pour un atterrissage sans aucune vibration.',
              headSensorsFace: 'Disque facial parabolique amplificateur d’ondes sonores, grands yeux sphériques dorés et bleus.',
              clothingOrArmor: 'Module d’écoute passif intégré dans la nuque avec antenne filaire rétractable.',
              postureAndStance: 'Perchée sur une branche architecturale en porte-à-faux, tête pivotée vers l’observateur.',
              scaleHeight: '1,60 m d’envergure / 6 kg',
              behaviorAndRole: 'Surveillance passive des écosystèmes nocturnes sans perturber la faune indigène.',
              beyond2126Rules: ['Absence totale de bruit mécanique', 'Disque facial circulaire parfait', 'Éclairage doux non intrusif'],
              masterPrompt: `3D character model in Certified Beyond 2126 design: Nocturnal Spectral Owl. A 1.60m wingspan bio-synthetic owl designed for silent acoustic stealth. Layered pearl-grey and pure white nano-textured sound-dampening feathers, circular acoustic dish face, and mesmerizing gold-and-blue focal lenses. Perched silently on a sleek white structural beam. Mysterious, elegant, photorealistic character sculpture.`
            }
          ]
        }
      ]
    },
    {
      id: 'bio-cephalopodes-abyssaux',
      code: '02.C',
      title: 'Céphalopodes, Méduses & Abysses',
      titleEn: 'Cephalopods, Medusae & Deep Abyssal Beings',
      families: [
        {
          id: 'pieuvres-meduses-quantiques',
          code: '02.C.01',
          title: 'Poulpes Quantiques & Méduses Éthérées',
          titleEn: 'Quantum Octopodes & Ethereal Medusae',
          description: 'Organismes tentaculaires à intelligence diffuse et corps en hydrogel semi-conducteur bioluminescent.',
          characters: [
            {
              id: 'poulpe-neural-abyssal',
              code: '02.C.01.a',
              title: 'Céphalopode Synaptique Poly-Bras',
              titleEn: 'Synaptic Deep-Abyss Cephalopod',
              description: 'Poulpe bio-organique augmenté dont les huit tentacules manipulent simultanément plusieurs consoles quantiques.',
              morphology: 'Céphalopode flottant de 3,50 m d’envergure, manteau cérébral allongé hautement développé.',
              materialsAndSkin: 'Peau caméléonique nano-chromatique blanche capable d’onduler en bleu roi et violet électrique.',
              limbsAndAppendages: 'Huit tentacules à ventouses magnétiques et micro-palpeurs à transmission de données synaptiques.',
              headSensorsFace: 'Yeux horizontaux à fente d’un bleu profond avec récepteurs de champs électromagnétiques.',
              clothingOrArmor: 'Armature crânienne blanche protégeant le cerveau supérieur et propulseur hydro-ionique doux.',
              postureAndStance: 'En lévitation fluide dans une colonne d’eau ou de gaz dense, tentacules déployés harmonieusement.',
              scaleHeight: '3,50 m d’envergure / 90 kg',
              behaviorAndRole: 'Calcul parallèle sous-marin, déchiffrement cryptographique et gestion de nœuds océaniques.',
              beyond2126Rules: ['Ondulations chromatophores bleues', 'Translucidité du manteau', 'Design organique de très haute précision'],
              masterPrompt: `A photorealistic 3D character asset in Certified Beyond 2126 aesthetic: Synaptic Deep-Abyss Cephalopod. A mesmerizing 3.50m wide cybernetic octopus floating in deep aquatic ether. Translucent white and opalescent chromatic skin with pulsing royal-blue (#2563EB) bio-photonic neural pulses coursing along its eight graceful tentacles. Polished white ceramic cranial protective crest and hypnotic blue horizontal slit eyes. Extraordinary detail, aquatic luxury sci-fi render.`
            },
            {
              id: 'meduse-solaire-flottante',
              code: '02.C.01.b',
              title: 'Méduse Solaire Éthérée',
              titleEn: 'Solar-Ethereal Aeromedusa',
              description: 'Organisme vélifère flottant dans les airs grâce à une coupole remplie d’hélium chaud et filaments photo-voltaïques.',
              morphology: 'Ombrelle translucide de 4 mètres de diamètre surplombant une cascade de filaments soyeux de 6 mètres.',
              materialsAndSkin: 'Membrane en graphène ultra-fin blanc nacré transparent, filaments en soie d’araignée synthétique conductrice.',
              limbsAndAppendages: 'Dizaines de filaments suspendus ondulant au vent pour capter les ions solaires.',
              headSensorsFace: 'Noyau central pulsatil en verre optique bleu flottant au centre de l’ombrelle.',
              clothingOrArmor: 'Structure sans squelette rigide, auto-stabilisée par résonance électrostatique.',
              postureAndStance: 'En ascension lente dans le ciel crépusculaire, brillant d’une douce phosphorescence.',
              scaleHeight: '4 m de diamètre / 8 m de longueur totale / 20 kg',
              behaviorAndRole: 'Capture d’énergie atmosphérique et purification de l’air ambiant.',
              beyond2126Rules: ['Légèreté absolue', 'Transparence luminescente opalescente', 'Mouvement hypnotique'],
              masterPrompt: `Certified Beyond 2126 3D entity model: Solar-Ethereal Aeromedusa. A 4-meter wide translucent pearl-white aerogel bell drifting gracefully in the upper atmosphere, trailing 6-meter delicate filaments woven from conductive optical silk. A central suspended core radiates a serene royal-blue pulse. Ethereal, tranquil, breathtaking cinematic lighting and pristine transparency.`
            }
          ]
        }
      ]
    },
    {
      id: 'bio-chimeres-mythiques',
      code: '02.D',
      title: 'Créatures Mythologiques & Chimères 2126',
      titleEn: 'Mythological Creatures & Beyond 2126 Chimeras',
      families: [
        {
          id: 'dragons-phenix-synthetiques',
          code: '02.D.01',
          title: 'Dragons & Phénix Bio-Céramiques',
          titleEn: 'Bioceramic Dragons & Solar Phoenixes',
          description: 'Réinterprétation futuriste des légendes universelles : dragons aérodynamiques et oiseaux de feu plasmatiques.',
          characters: [
            {
              id: 'dragon-stellaire-monocoque',
              code: '02.D.01.a',
              title: 'Dragon Stellaire Nano-Céramique',
              titleEn: 'Nanoceramic Stellar Dragon',
              description: 'Créature reptilienne légendaire réinventée comme un titan aérodynamique monocoque blanc et titane.',
              morphology: 'Reptile ailé majestueux de 18 mètres de long, silhouette sculpturale digne d’un hypercar interstellaire.',
              materialsAndSkin: 'Écailles facettées en nano-céramique blanche immaculée polie comme du marbre, jointures en graphite.',
              limbsAndAppendages: 'Quatre pattes puissantes à griffes diamantées, deux ailes articulées à membrane en graphène semi-rigide.',
              headSensorsFace: 'Crâne draconique cornu racé, yeux ardents d’un bleu saphir pur, gueule émettrice de faisceau plasma bleu.',
              clothingOrArmor: 'Crête dorsale profilée agissant comme un dissipateur thermique à volets mobiles.',
              postureAndStance: 'Dressé sur un rocher d’astéroïde, ailes à demi déployées dans une majesté souveraine.',
              scaleHeight: '18 m de long / 12 m d’envergure / 14 tonnes',
              behaviorAndRole: 'Gardien ancestral d’arches stellaires et symbole de puissance civilisatrice.',
              beyond2126Rules: ['Pureté automobile de la carrosserie', 'Absence de toute monstruosité sanguinolente', 'Noblesse technologique'],
              masterPrompt: `Majestic full-body 3D character asset in Certified Beyond 2126 design: Nanoceramic Stellar Dragon. An 18-meter long mythic dragon reimagined with the immaculate styling of a hyper-luxury aerospace vessel. Faceted pearl-white ceramic armor scales, dark graphite articulation junctions, and razor-sharp geometric horns. Broad wings with semi-rigid graphene membranes and brilliant royal-blue (#2563EB) interior glow emitting from throat and wing ribs. Proud posture atop a sculpted mineral base. Epic, regal, photorealistic 8K render.`
            },
            {
              id: 'phenix-solaire-ionique',
              code: '02.D.01.b',
              title: 'Phénix d’Énergie Solaire Blanche',
              titleEn: 'White-Solar Ion Phoenix',
              description: 'Oiseau mythologique immortel dont le corps est tissé de plasma ionique blanc et de flammes froides bleu roi.',
              morphology: 'Aviaire royal de 6 mètres d’envergure, longue queue ondulante de filaments de lumière.',
              materialsAndSkin: 'Noyau cristallin blanc entouré d’un halo de feu photonique pur sans fumée ni cendre.',
              limbsAndAppendages: 'Ailes de lumière cohérente pouvant se densifier en bouclier solide impénétrable.',
              headSensorsFace: 'Tête ornée d’une couronne de rayons solaires, regard omniscient étincelant.',
              clothingOrArmor: 'Bracelets d’ancrage en titane blanc aux serres maintenant la cohésion de son champ d’énergie.',
              postureAndStance: 'En plein essor vertical ascendant, queue traçant une spirale de lumière dorée et bleue.',
              scaleHeight: '6 m d’envergure / 4,5 m de longueur',
              behaviorAndRole: 'Régénération des biomes calcinés et transmutation de l’énergie stellaire en matière vitale.',
              beyond2126Rules: ['Feu blanc et bleu pur', 'Aucune noirceur ni suie', 'Luminosité transcendante'],
              masterPrompt: `A 3D character sculpture in Certified Beyond 2126 philosophy: White-Solar Ion Phoenix. A legendary 6m wingspan avian spirit composed of cohesive white photonic fire and cool royal-blue plasma ribbons. A solid white crystal core forms its graceful beak and talons, held by pristine titanium cuff rings. Ascending dynamically in a spiral of pure light without smoke or embers. Transcendent, divine, futuristic mythic 3D art.`
            }
          ]
        }
      ]
    }
  ]
};
