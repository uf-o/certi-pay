import { CharacterRoot } from '../charactersTaxonomyTypes.js';

export const MONOCOQUE_CHARACTER_ROOT: CharacterRoot = {
  id: 'monocoque',
  number: '03',
  code: 'MONO-2126',
  title: 'Monocoque',
  titleEn: 'Monocoque & Synthetic Entities',
  coreQuestion: 'Quelle anatomie mécanique, robotique ou synthétique non-humaine structure cet être artificiel ?',
  description: 'Robots humanoïdes purs, robots non-humanoïdes, drones autonomes, châssis industriels monocoques et intelligences incarnées.',
  color: 'blue',
  accentHex: '#2563EB',
  subCategories: [
    {
      id: 'mono-robots-humanoides',
      code: '03.A',
      title: 'Robots Humanoïdes de Haute Précision',
      titleEn: 'High-Precision Humanoid Robots',
      families: [
        {
          id: 'robots-service-chirurgie',
          code: '03.A.01',
          title: 'Robots Médicaux, Domestiques & Laboratoire',
          titleEn: 'Clinical, Laboratory & Domestic Bots',
          description: 'Robots humanoïdes sans peau synthétique, assumant pleinement leur structure mécanique d’albâtre et de chrome.',
          characters: [
            {
              id: 'robot-chirurgien-monocoque',
              code: '03.A.01.a',
              title: 'Praticien Automatisé Apex-Med',
              titleEn: 'Apex-Med Clinical Automaton',
              description: 'Robot androïde médical blanc immaculé aux jointures magnétiques sans friction et aux capteurs antiseptiques.',
              morphology: 'Humanoïde gracile de 1,82 m, torse monocoque scellé sous vide sans aucune visserie visible.',
              materialsAndSkin: 'Coque extérieure en résine nano-céramique blanche antibactérienne, armature interne en titane médical brossé.',
              limbsAndAppendages: 'Bras quadruples modulaires pouvant se dédoubler en bras de micro-manipulation chirurgicale.',
              headSensorsFace: 'Tête ovoïde lisse avec visière noire miroir incurvée affichant des données biométriques en bleu royal.',
              clothingOrArmor: 'Châssis auto-stérile autonettoyant par pulsations UV intégrées dans les rainures d’assemblage.',
              postureAndStance: 'Debout en posture clinique attentive, bras repliés avec une géométrie impeccable.',
              scaleHeight: '1,82 m / 72 kg',
              behaviorAndRole: 'Interventions chirurgicales d’urgence autonomes, réanimation et analyse cellulaire instantanée.',
              beyond2126Rules: ['Blancheur clinique absolue', 'Lignes de fuite épurées', 'Accents bleu médical #2563EB'],
              masterPrompt: `Generate a full-body 3D character asset in Certified Beyond 2126 design: Apex-Med Clinical Automaton. A pristine 1.82m tall humanoid medical robot engineered with seamless pearl-white nano-ceramic monocoque panels and brushed titanium frictionless magnetic joints. Sleek ovoid head with a curved smoked-black visor displaying subtle royal-blue biometric diagnostics. Dual auxiliary precision surgical micro-arms folded neatly behind the shoulder blades. Immaculate, sterile, museum-quality 3D render.`
            },
            {
              id: 'majordome-souverain-monocoque',
              code: '03.A.01.b',
              title: 'Intendant Protocollaire Haute-Sphère',
              titleEn: 'High-Sphere Protocol Steward',
              description: 'Robot domestique de très grand luxe au design inspiré de la haute horlogerie et du minimalisme aérospatial.',
              morphology: 'Silhouette longiligne aristocratique de 1,90 m, démarche silencieuse feutrée.',
              materialsAndSkin: 'Carrosserie blanche satinée, finitions en or blanc brossé et inserts en graphite sombre.',
              limbsAndAppendages: 'Mains anthropomorphes à 5 doigts à sensibilité tactile supérieure à la peau humaine.',
              headSensorsFace: 'Visage sculpté stylisé sans bouche ni yeux individuels, remplacés par une ligne lumineuse discrète.',
              clothingOrArmor: 'Veston court monocoque intégré à revers taillés au laser et épaulettes effilées.',
              postureAndStance: 'Légère inclinaison respectueuse de la tête, mains jointes devant la taille.',
              scaleHeight: '1,90 m / 78 kg',
              behaviorAndRole: 'Gestion de demeures planétaires d’exception, sommellerie moléculaire et sécurité rapprochée courtoise.',
              beyond2126Rules: ['Élégance de majordome futuriste', 'Finition horlogère suisse', 'Minimalisme souverain'],
              masterPrompt: `A sophisticated 3D character model in Certified Beyond 2126 style: High-Sphere Protocol Steward. 1.90m tall aristocratic humanoid butler robot crafted with satin white monocoque armor plates, brushed white-gold accents, and dark graphite under-chassis. Stylized minimalist faceless head with a calm royal-blue horizontal light slit. Poised in a dignified, respectful slight bow with hands neatly clasped. Sublime luxury and futuristic refinement.`
            }
          ]
        },
        {
          id: 'robots-tactiques-defense',
          code: '03.A.02',
          title: 'Sentinelles & Unités de Maintien',
          titleEn: 'Defense Sentinels & Peacekeepers',
          description: 'Unités de protection lourde et de maintien de l’ordre stellaire au blindage composite impénétrable.',
          characters: [
            {
              id: 'sentinelle-tactique-monobloc',
              code: '03.A.02.a',
              title: 'Sentinelle d’Intervention Aegis',
              titleEn: 'Aegis Intervention Peacekeeper',
              description: 'Humanoïde tactique imposant doté de générateurs de champ de force vectoriel montés sur les avant-bras.',
              morphology: 'Robuste, athlétique lourd, 2,05 m, torse en V caréné comme une proue de navire spatial.',
              materialsAndSkin: 'Blindage céramique composite balistique blanc mat avec renforts en carbure de silicium noir.',
              limbsAndAppendages: 'Avant-bras épais intégrant des boucliers énergétiques rétractables à déploiement instantané.',
              headSensorsFace: 'Casque monobloc anguleux avec lentille de ciblage lidar bleu royal centrale et récepteurs sonores latéraux.',
              clothingOrArmor: 'Plastron thoracique monocoque incliné pour dévier les tirs cinétiques et lasers.',
              postureAndStance: 'En garde tactique stable, un bras bouclier levé à mi-hauteur, prêt à absorber un impact.',
              scaleHeight: '2,05 m / 140 kg',
              behaviorAndRole: 'Protection des convois de secours, sécurisation des sas d’amarrage et confinement de brèches.',
              beyond2126Rules: ['Puissance visuelle maîtrisée sans agressivité barbare', 'Blanc tactique propre', 'Affichage d’interface bleu'],
              masterPrompt: `Certified Beyond 2126 3D character render: Aegis Intervention Peacekeeper. Imposing 2.05m tall tactical humanoid robot with angular matte-white ceramic ballistic armor and charcoal silicon-carbide joints. Forearms feature integrated flush deployable energy-shield emitters glowing with faint blue ionized field lines. Faceless geometric head with a single horizontal sapphire-blue LiDAR optic. Balanced defensive readiness stance. Powerful, protective, ultra-clean aesthetic.`
            }
          ]
        }
      ]
    },
    {
      id: 'mono-robots-non-humanoides',
      code: '03.B',
      title: 'Robots Non-Humanoïdes & Quadrupèdes',
      titleEn: 'Non-Humanoid Bots & Quadruped Platforms',
      families: [
        {
          id: 'quadrupedes-transport-terrain',
          code: '03.B.01',
          title: 'Quadrupèdes Tout-Terrain & Mules d’Exploration',
          titleEn: 'All-Terrain Quadrupeds & Exploration Mules',
          description: 'Véhicules-personnages quadrupèdes autonomes capables d’escalader des parois rocheuses et transporter du matériel vital.',
          characters: [
            {
              id: 'mule-quadrupede-titan',
              code: '03.B.01.a',
              title: 'Plateforme Tout-Terrain Vanguard-4',
              titleEn: 'Vanguard-4 Autonomous Explorer Mule',
              description: 'Robot quadrupède robuste au dos plat intégrant un rack modulaire d’équipement et des jambes à amortissement adaptatif.',
              morphology: 'Quadrupède trapu de 1,80 m de long et 1,20 m de haut, centre de gravité très bas.',
              materialsAndSkin: 'Coque supérieure en polymère thermoplastique blanc ultra-résistant, jambes tubulaires en titane.',
              limbsAndAppendages: 'Quatre jambes indépendantes à trois articulations avec pieds sphériques à adhérence électro-statique.',
              headSensorsFace: 'Tourelle frontale pivotante à 360 degrés équipée de caméras stéréoscopiques et télémètres lidar.',
              clothingOrArmor: 'Bâche de protection étanche Certified Beyond 2126 couvrant la baie de chargement dorsal.',
              postureAndStance: 'Campé sur ses quatre appuis sur un sol rocailleux accidenté, prêt à bondir par-dessus une crevasse.',
              scaleHeight: '1,20 m de haut / 1,80 m de long / 210 kg',
              behaviorAndRole: 'Transport autonome d’instruments scientifiques, forage d’échantillons et cartographie de surface.',
              beyond2126Rules: ['Stabilité architecturale rassurante', 'Finition blanche impeccable malgré l’usage utilitaire'],
              masterPrompt: `Masterful 3D model asset in Certified Beyond 2126 design: Vanguard-4 Autonomous Explorer Mule. Heavy-duty 1.80m long quadrupedal exploration robot with a low-slung pearl-white monocoque chassis and articulated brushed titanium legs ending in rubberized sphere footpads. A 360-degree cylindrical sensory turret on the forward brow glows with dual royal-blue optical sensors. Secure modular white cargo pod mounted seamlessly on its back. Placed on rugged alien basalt. Crisp, hyper-detailed render.`
            },
            {
              id: 'serpent-robotique-forage',
              code: '03.B.01.b',
              title: 'Sonde Ophidienne des Profondeurs',
              titleEn: 'Deep-Void Ophidian Probe',
              description: 'Robot serpentiforme segmenté capable de se glisser dans les failles de glace et les conduites de réacteurs.',
              morphology: 'Corps tubulaire articulé de 6 mètres de long composé de 24 segments imbriqués.',
              materialsAndSkin: 'Segments de blindage blancs en tuiles imbriquées étanches, jointures en élastomère sombre.',
              limbsAndAppendages: 'Aucun membre externe : locomotion par ondulation péristaltique et micro-propulsion à air comprimé.',
              headSensorsFace: 'Tête conique ogivale avec foret ultrasonique rétractable et couronne de huit micro-optiques bleues.',
              clothingOrArmor: 'Coque lisse hydrophobe résistante aux acides et aux températures cryogéniques extrêmes.',
              postureAndStance: 'Enroulé en spirale élégante, tête redressée prête à plonger dans un orifice.',
              scaleHeight: '6 m de longueur déroulée / 18 cm de diamètre / 85 kg',
              behaviorAndRole: 'Inspection interne de tuyauteries spatiales, exploration de crevasses de lunes glacées.',
              beyond2126Rules: ['Continuité serpentine fluide', 'Absence d’aspérités rugueuses', 'Anneaux de lumière bleue entre les segments'],
              masterPrompt: `3D character model in Certified Beyond 2126 aesthetic: Deep-Void Ophidian Probe. A sleek 6-meter segmented robotic snake constructed from 24 interlocking pearl-white ceramic rings separated by dark elastomer gaskets with pulsing royal-blue (#2563EB) light rings. Conic sensor head with an ultrasonic drill tip and multi-spectral blue lenses. Coiled gracefully like high-tech kinetic sculpture. Extraordinary texture and mechanical realism.`
            }
          ]
        }
      ]
    },
    {
      id: 'mono-intelligences-incarnees',
      code: '03.C',
      title: 'Intelligences Incarnées & Monolithes Mobiles',
      titleEn: 'Embodied AIs & Floating Monoliths',
      families: [
        {
          id: 'monolithes-spheres-ia',
          code: '03.C.01',
          title: 'Monolithes de Calcul & Orbes Sentientes',
          titleEn: 'Computing Monoliths & Sentient Orbs',
          description: 'Entités d’intelligence artificielle pure incarnées dans des formes géométriques parfaites en lévitation magnétique.',
          characters: [
            {
              id: 'monolithe-calcul-mobile',
              code: '03.C.01.a',
              title: 'Monolithe Quantique Sentient Aethel',
              titleEn: 'Aethel Sentient Quantum Monolith',
              description: 'Prisme géométrique monolithique immaculé flottant à 50 cm du sol, contenant l’esprit d’une IA de classe stellaire.',
              morphology: 'Prisme rectangulaire vertical de 2,20 m de haut aux proportions 1 : 4 : 9, sans membres.',
              materialsAndSkin: 'Surface en nano-céramique blanche parfaitement plane, sans aucun joint, absorbant la lumière avec douceur.',
              limbsAndAppendages: 'Aucun membre physique : manipulation de la matière par télékinésie gravitationnelle de proximité.',
              headSensorsFace: 'Fente verticale centrale unique pulsant au rythme des réflexions de l’IA en bleu saphir et violet.',
              clothingOrArmor: 'Monolithe pur et indivisible, lévitant par répulsion de point zéro.',
              postureAndStance: 'Flottant immobile et silencieux, inclinant subtilement ses faces selon ses interlocuteurs.',
              scaleHeight: '2,20 m de haut / 0,80 m de large / 0,20 m d’épaisseur / 300 kg équivalent',
              behaviorAndRole: 'Supervision de cités entières, calcul des trajectoires de saut supraluminique et arbitrage légal.',
              beyond2126Rules: ['Perfection géométrique absolue', 'Zéro fioriture superficielle', 'Lumière intérieure fascinante'],
              masterPrompt: `A transcendent 3D character entity in Certified Beyond 2126 aesthetic: Aethel Sentient Quantum Monolith. An immaculate 2.20m tall geometric prism with classic 1:4:9 proportions floating serenely half a meter above a pristine white gallery floor. Flawless white nano-ceramic facade featuring a single vertical hairline groove glowing with an intelligent pulsating royal-blue and violet quantum flame. Minimalist, divine, awe-inspiring sci-fi character creation.`
            },
            {
              id: 'orbe-sentiente-gyroscopique',
              code: '03.C.01.b',
              title: 'Noyau Omniscient Sphérique Nexus',
              titleEn: 'Nexus Gyroscopic Sentient Core',
              description: 'Sphère centrale en lévitation entourée de trois anneaux concentriques à rotation gyroscopique indépendante.',
              morphology: 'Sphère de 1,20 m de diamètre encadrée par des anneaux gyroscopiques de 2 mètres d’envergure.',
              materialsAndSkin: 'Sphère blanche d’albâtre polie miroir, anneaux en titane brossé à propulsion magnétique.',
              limbsAndAppendages: 'Champs scalaires émis par les anneaux permettant de saisir et scanner des objets à distance.',
              headSensorsFace: 'Un œil optique central sphérique à diaphragme optique bleu profond rappelant une planète miniature.',
              clothingOrArmor: 'Structure auto-portante orbitale sans support mécanique physique.',
              postureAndStance: 'En rotation gyroscopique douce en apesanteur, anneaux tournant à des vitesses différentielles calmes.',
              scaleHeight: '2,00 m de diamètre total / 110 kg',
              behaviorAndRole: 'Cœur de contrôle d’astronef, navigation astrale et décryptage des signaux extraterrestres.',
              beyond2126Rules: ['Fluidité gyroscopique hypnotique', 'Anneaux aux biseaux parfaits', 'Lueur bleu électrique nette'],
              masterPrompt: `Certified Beyond 2126 3D entity model: Nexus Gyroscopic Sentient Core. A 1.20m diameter pristine white mirror-finish sphere suspended in zero gravity, encased within three interlocking gimbal rings of brushed white titanium spinning on differential axes. The sphere features a luminous sapphire-blue optical lens reminiscent of a living planet. Floating silently with faint blue gravimetric heat shimmer. Majestic, cosmic, ultra-detailed 3D render.`
            }
          ]
        }
      ]
    }
  ]
};
