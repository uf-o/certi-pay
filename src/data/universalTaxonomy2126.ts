/**
 * TAXONOMIE UNIVERSELLE — BEYOND 2126
 * Recensement exhaustif des assets par catégorie (4 Catégories, 71 Sous-Catégories, ~1700+ assets)
 */

export interface TaxonomySubCategory {
  id: string;
  code: string; // e.g. "1.1", "2.5", "3.8", "4.7"
  categoryId: 'objets' | 'personnages' | 'animaux' | 'paysages';
  categoryTitle: string;
  title: string;
  titleEn: string;
  items: string[];
  rules: string;
}

export const UNIVERSAL_TAXONOMY_2126: TaxonomySubCategory[] = [
  // ==========================================
  // MONOCOQUE // 01 — OBJETS FUTURISTES (20 Sous-catégories)
  // ==========================================
  {
    id: 'tax_1_1',
    code: '1.1',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Véhicules Terrestres',
    titleEn: 'Land Vehicles',
    items: [
      'Voitures, berlines, SUV, sportives, concept-cars',
      'Motos, scooters, hoverbikes, motos lévitantes',
      'Vélos, vélos électriques, vélos monocoques, vélos biomécaniques',
      'Bus, navettes, tramways, trains, TGV, trains lévitants',
      'Camions, poids lourds, semi-remorques, convois autonomes',
      'Véhicules de chantier (pelleteuses, grues mobiles, bulldozers)',
      'Véhicules agricoles (tracteurs, moissonneuses, drones agricoles)',
      'Véhicules militaires (chars, transports de troupes, buggys)',
      'Véhicules d\'urgence (ambulances, pompiers, police)',
      'Rovers, véhicules d\'exploration planétaire',
      'Hoverboards, gyropodes, monoroues, pods personnels'
    ],
    rules: 'Coque monocoque moulée continue, lévitation magnétique, zéro visserie apparente.'
  },
  {
    id: 'tax_1_2',
    code: '1.2',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Véhicules Aériens',
    titleEn: 'Aerial Vehicles',
    items: [
      'Avions, jets, avions furtifs, avions solaires',
      'Hélicoptères, drones, quadricoptères, drones de livraison',
      'Planeurs, deltaplanes, wingsuits, jetpacks',
      'Soucoupes, disques volants, vaisseaux atmosphériques',
      'Ballons, dirigeables, montgolfières, zeppelins',
      'Taxis volants, navettes aériennes, capsules volantes'
    ],
    rules: 'Ailes à géométrie variable continue, propulsion ionique silencieuse, verrière fumée.'
  },
  {
    id: 'tax_1_3',
    code: '1.3',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Véhicules Spatiaux',
    titleEn: 'Space Vehicles',
    items: [
      'Vaisseaux spatiaux, navettes, capsules orbitales',
      'Stations spatiales mobiles, vaisseaux-mères',
      'Rovers spatiaux, sondes, satellites',
      'Vaisseaux interstellaires, générationnels, colonisateurs',
      'Modules d\'atterrissage, modules de retour',
      'Téléscopes spatiaux, observatoires orbitaux'
    ],
    rules: 'Bouclier thermique composite céramique satiné, réacteurs toriques supraconducteurs.'
  },
  {
    id: 'tax_1_4',
    code: '1.4',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Véhicules Maritimes & Sous-marins',
    titleEn: 'Maritime & Subsea Vehicles',
    items: [
      'Bateaux, yachts, voiliers, catamarans',
      'Sous-marins, submersibles, capsules de plongée',
      'Hydroptères, hovercrafts, véhicules amphibies',
      'Porte-conteneurs, pétroliers, cargos autonomes',
      'Navires de guerre, frégates, destroyers',
      'Bases sous-marines mobiles, cités flottantes'
    ],
    rules: 'Carènes hydrodynamiques bio-inspirées (raie/dauphin), derme anti-friction nano-texturé.'
  },
  {
    id: 'tax_1_5',
    code: '1.5',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Outils Manuels & Électriques',
    titleEn: 'Manual & Electric Tools',
    items: [
      'Marteaux, tournevis, clés, pinces, tenailles',
      'Perceuses, scies, meuleuses, ponceuses',
      'Outils de mesure (mètres, lasers, niveaux, équerres)',
      'Outils de jardinage (bêches, râteaux, sécateurs)',
      'Outils de construction (truelles, brouettes, échafaudages)',
      'Outils de précision (micromètres, pieds à coulisse)',
      'Outils quantiques, outils bio-photoniques, outils nano'
    ],
    rules: 'Poignées biométriques auto-adaptatives, interfaces haptiques invisibles.'
  },
  {
    id: 'tax_1_6',
    code: '1.6',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Armes & Défense',
    titleEn: 'Defense & Shielding',
    items: [
      'Armes blanches (épées, couteaux, lances, haches)',
      'Armes à feu (pistolets, fusils, mitrailleuses, snipers)',
      'Armes énergétiques (lasers, plasma, railguns, canons à ions)',
      'Armes bio-photoniques, neutralisateurs, disrupteurs',
      'Boucliers, armures, exosquelettes de combat',
      'Munitions, grenades, missiles, torpilles',
      'Systèmes de défense automatisés, tourelles, drones de combat'
    ],
    rules: 'Neutralisateurs à impulsion cinétique sans létalité, coques monoblocs titane satiné.'
  },
  {
    id: 'tax_1_7',
    code: '1.7',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Appareils Électroniques & Numériques',
    titleEn: 'Electronic & Digital Devices',
    items: [
      'Ordinateurs, laptops, serveurs, supercalculateurs',
      'Téléphones, smartphones, tablettes, phablettes',
      'Écrans, moniteurs, TV, projecteurs holographiques',
      'Caméras, appareils photo, drones caméras',
      'Consoles de jeu, casques VR/AR, interfaces neurales',
      'Imprimantes 3D, scanners 3D, bio-imprimantes',
      'Robots domestiques, assistants IA, enceintes connectées',
      'Montres connectées, bracelets fitness, implants électroniques'
    ],
    rules: 'Surfaces continues sans boutons mécaniques, projection volumétrique holographique.'
  },
  {
    id: 'tax_1_8',
    code: '1.8',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Objets du Quotidien',
    titleEn: 'Everyday Living Objects',
    items: [
      'Mobilier (tables, chaises, lits, canapés, armoires, étagères)',
      'Ustensiles de cuisine (casseroles, poêles, couteaux, planches)',
      'Vaisselle (assiettes, verres, tasses, couverts)',
      'Électroménager (réfrigérateurs, fours, lave-vaisselle, micro-ondes)',
      'Luminaires (lampes, suspensions, réverbères, néons)',
      'Textiles (rideaux, tapis, coussins, draps, serviettes)',
      'Objets de décoration (vases, cadres, statues, tableaux)',
      'Objets de rangement (boîtes, bacs, tiroirs, organisateurs)'
    ],
    rules: 'Chauffe et refroidissement par induction moléculaire, mobilier en suspension magnétique.'
  },
  {
    id: 'tax_1_9',
    code: '1.9',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Vêtements & Accessoires',
    titleEn: 'Garments & Accessories',
    items: [
      'Vêtements (chemises, pantalons, robes, manteaux, vestes)',
      'Chaussures (baskets, bottes, sandales, chaussures de sport)',
      'Sacs (sacs à main, sacs à dos, valises, mallettes)',
      'Bijoux (bagues, colliers, bracelets, boucles d\'oreilles)',
      'Lunettes (de vue, de soleil, connectées, VR)',
      'Chapeaux (casquettes, bonnets, chapeaux, casques)',
      'Gants, ceintures, écharpes, cravates, montres'
    ],
    rules: 'Tissus intelligents autorégulés thermiquement, micro-fibres sans couture apparente.'
  },
  {
    id: 'tax_1_10',
    code: '1.10',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Énergie & Ressources',
    titleEn: 'Energy & Power Core',
    items: [
      'Générateurs, alternateurs, dynamos',
      'Batteries, piles, accumulateurs, supercondensateurs',
      'Réacteurs (nucléaires, à fusion, quantiques)',
      'Panneaux solaires, éoliennes, hydroliennes',
      'Transformateurs, câbles, conduites, pipelines',
      'Carburants, biocarburants, matières premières',
      'Modules d\'énergie portable, cellules à combustible'
    ],
    rules: 'Confinement magnétique de plasma froid, anneaux toriques supraconducteurs visibles.'
  },
  {
    id: 'tax_1_11',
    code: '1.11',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Modules & Structures Mobiles',
    titleEn: 'Modules & Mobile Habitats',
    items: [
      'Modules monocoques, modules habitables',
      'Conteneurs, capsules, pods, cubes modulaires',
      'Bases mobiles, avant-postes, laboratoires mobiles',
      'Stations de recharge, bornes, relais',
      'Unités de stockage, entrepôts mobiles, silos'
    ],
    rules: 'Angles biseautés hermétiques, déploiement télescopique sans vérins apparents.'
  },
  {
    id: 'tax_1_12',
    code: '1.12',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Instruments Scientifiques & Médicaux',
    titleEn: 'Scientific & Medical Instruments',
    items: [
      'Microscopes, télescopes, spectromètres, analyseurs',
      'Scanners, IRM, échographes, radiographies',
      'Robots chirurgicaux, bras médicaux, nanorobots',
      'Prothèses, organes artificiels, implants',
      'Instruments de laboratoire (pipettes, centrifugeuses)',
      'Équipements de diagnostic, capteurs biométriques'
    ],
    rules: 'Finitions blanches stériles cliniques, éclairage annulaire ultraviolet / bleu spectral.'
  },
  {
    id: 'tax_1_13',
    code: '1.13',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Objets Artistiques & Culturels',
    titleEn: 'Artistic & Cultural Artifacts',
    items: [
      'Instruments de musique (guitares, pianos, violons, synthétiseurs)',
      'Œuvres d\'art (sculptures, peintures, installations)',
      'Livres, manuscrits, parchemins, tablettes',
      'Objets rituels, reliques, artefacts',
      'Jeux de société, cartes, dés, échecs'
    ],
    rules: 'Résonateurs acoustiques en céramique résonante, tablettes à encre quantique.'
  },
  {
    id: 'tax_1_14',
    code: '1.14',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Objets de Sport & Loisirs',
    titleEn: 'Sports & Recreational Gear',
    items: [
      'Ballons, ballons de football, basketball, tennis',
      'Raquettes, battes, clubs de golf, crosses',
      'Équipements de sport (casques, protections, gants)',
      'Vélos de sport, skates, rollers, trottinettes',
      'Équipements de camping, randonnée, survie',
      'Jouets, peluches, figurines, LEGO'
    ],
    rules: 'Structure tubulaire continue, absorption cinétique à polymère non-newtonien.'
  },
  {
    id: 'tax_1_15',
    code: '1.15',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Objets de Communication',
    titleEn: 'Communication & Relays',
    items: [
      'Antennes, radars, satellites de communication',
      'Radios, talkies-walkies, émetteurs, récepteurs',
      'Balises, bornes Wi-Fi, relais, répéteurs',
      'Téléphones fixes, fax, téléscripteurs'
    ],
    rules: 'Émetteurs paraboliques intégrés, réseau maillé quantique sécurisé.'
  },
  {
    id: 'tax_1_16',
    code: '1.16',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Robots & Automates',
    titleEn: 'Robots & Automata (Non-humanoid)',
    items: [
      'Robots industriels, bras robotisés, chaînes de montage',
      'Robots domestiques, aspirateurs, tondeuses',
      'Robots humanoïdes, androïdes, gynoïdes (formes non conscientes)',
      'Drones autonomes, essaims de drones',
      'Robots explorateurs, sous-marins, spatiaux',
      'IA incarnées, entités robotiques'
    ],
    rules: 'Articulations sphériques sous enveloppe silicone, capteurs de flux intégrés.'
  },
  {
    id: 'tax_1_17',
    code: '1.17',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Objets Connectés & IoT',
    titleEn: 'Connected IoT Nodes',
    items: [
      'Capteurs (température, mouvement, humidité, lumière)',
      'Actionneurs, moteurs, servomoteurs',
      'Objets connectés (ampoules, prises, thermostats)',
      'Réseaux maillés, nœuds de communication',
      'Interfaces haptiques, gants, combinaisons'
    ],
    rules: 'Noyaux micro-scellés sans pile remplaçable, captation d\'énergie ambiante RF.'
  },
  {
    id: 'tax_1_18',
    code: '1.18',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Objets de Construction & Bricolage',
    titleEn: 'Construction & Material Modules',
    items: [
      'Matériaux (briques, ciment, bois, acier, verre)',
      'Échafaudages, coffrages, grues, nacelles',
      'Outils de maçonnerie, de charpente, de plomberie',
      'Peintures, vernis, colles, adhésifs',
      'Modules préfabriqués, structures démontables'
    ],
    rules: 'Polymères auto-cicatrisants, ancrages magnétiques haute puissance.'
  },
  {
    id: 'tax_1_19',
    code: '1.19',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Objets Alimentaires & Cuisine',
    titleEn: 'Food & Culinary Synthesizers',
    items: [
      'Aliments (fruits, légumes, viandes, céréales bio-imprimés)',
      'Boissons (eau, jus, sodas, alcools, cafés synthétisés)',
      'Ustensiles de cuisine (mixeurs, robots, friteuses)',
      'Conservateurs, emballages, conteneurs alimentaires',
      'Repas préparés, rations, aliments lyophilisés'
    ],
    rules: 'Syntétiseurs moléculaires, capsules de conservation sous vide cryogénique.'
  },
  {
    id: 'tax_1_20',
    code: '1.20',
    categoryId: 'objets',
    categoryTitle: 'MONOCOQUE // 01',
    title: 'Objets de Santé & Bien-être',
    titleEn: 'Health & Wellness Gear',
    items: [
      'Médicaments, comprimés, sirops, injections nano-vectorisées',
      'Dispositifs médicaux (pansements, attelles, béquilles)',
      'Exosquelettes médicaux, prothèses avancées',
      'Équipements de fitness (haltères, tapis, vélos)',
      'Produits de soin (crèmes, huiles, parfums régénérateurs)'
    ],
    rules: 'Dosage biochimique temps réel, bio-feedback par affichage dermique réactif.'
  },

  // ==========================================
  // HUMANITÉ 2126 // 02 — PERSONNAGES AUGMENTÉS (14 Sous-catégories)
  // ==========================================
  {
    id: 'tax_2_1',
    code: '2.1',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Humains par Âge',
    titleEn: 'Humans by Age Group',
    items: [
      'Bébés, nourrissons, nouveau-nés',
      'Enfants (3-12 ans)',
      'Adolescents (13-19 ans)',
      'Jeunes adultes (20-35 ans)',
      'Adultes (35-60 ans)',
      'Personnes âgées (60+ ans)',
      'Centenaires, transhumanistes immortels'
    ],
    rules: 'Teint sain, postures toniques régénérées par médecine télomérique.'
  },
  {
    id: 'tax_2_2',
    code: '2.2',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Humains par Genre',
    titleEn: 'Humans by Gender Spectrum',
    items: [
      'Hommes, femmes, non-binaires',
      'Androgynes, genderfluid, agenres',
      'Intersexués, transgenres'
    ],
    rules: 'Expressions fluides, silhouettes épurées harmonieuses.'
  },
  {
    id: 'tax_2_3',
    code: '2.3',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Humains par Profession',
    titleEn: 'Humans by Vocation',
    items: [
      'Scientifiques, chercheurs, professeurs',
      'Médecins, chirurgiens, infirmiers',
      'Ingénieurs, architectes, techniciens',
      'Pilotes, astronautes, navigateurs',
      'Soldats, policiers, gardes',
      'Artistes, musiciens, écrivains',
      'Enseignants, formateurs, éducateurs',
      'Agriculteurs, éleveurs, pêcheurs',
      'Ouvriers, artisans, constructeurs',
      'Dirigeants, politiciens, diplomates',
      'Explorateurs, aventuriers, pionniers',
      'Sportifs, athlètes, danseurs',
      'Marchands, commerçants, entrepreneurs',
      'Prêtres, moines, guides spirituels',
      'Hackers, pirates, rebelles'
    ],
    rules: 'Tenues professionnelles monopièces ergonomiques sans cols stricts ni attaches métalliques.'
  },
  {
    id: 'tax_2_4',
    code: '2.4',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Humains par Culture & Ethnie',
    titleEn: 'Culture, Ethnicity & Traditions',
    items: [
      'Cultures africaines, asiatiques, européennes',
      'Cultures américaines, océaniennes, arctiques',
      'Cultures nomades, sédentaires, insulaires',
      'Cultures urbaines, rurales, tribales',
      'Langues, dialectes, accents'
    ],
    rules: 'Motifs culturels tissés en fibres optiques bioluminescentes.'
  },
  {
    id: 'tax_2_5',
    code: '2.5',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Personnages Augmentés',
    titleEn: 'Augmented Humans',
    items: [
      'Implants neuraux, interfaces cerveau-machine',
      'Prothèses bioniques, membres artificiels',
      'Exosquelettes, armures augmentées',
      'Yeux bioniques, rétines artificielles',
      'Oreilles augmentées, implants auditifs',
      'Augmentations cognitives, mémoires externes',
      'Augmentations sensorielles, peaux synthétiques',
      'Augmentations physiques, muscles artificiels'
    ],
    rules: 'Lignes de données lumineuses Bleu Roi Certified (#2563EB), zéro connecteur vulgaire.'
  },
  {
    id: 'tax_2_6',
    code: '2.6',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Cyborgs & Hybrides',
    titleEn: 'Cyborgs & Hybrids',
    items: [
      'Cyborgs partiels, cyborgs complets',
      'Hybrides humain-animal',
      'Hybrides humain-machine',
      'Hybrides humain-végétal',
      'Hybrides humain-IA'
    ],
    rules: 'Transition derme/métal progressive par gradient biologique satiné.'
  },
  {
    id: 'tax_2_7',
    code: '2.7',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Androïdes & Robots Humanoïdes',
    titleEn: 'Conscious Androids',
    items: [
      'Androïdes de compagnie',
      'Androïdes de travail',
      'Androïdes de combat',
      'Gynoïdes, androgynes synthétiques',
      'Robots humanoïdes, réplicants, synthétiques'
    ],
    rules: 'Conscience IA manifeste, regard expressif avec iris à lentille optique fine.'
  },
  {
    id: 'tax_2_8',
    code: '2.8',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Clones & Mutants',
    titleEn: 'Clones & Gene-Edited Beings',
    items: [
      'Clones parfaits, clones défectueux',
      'Mutants, super-héros, super-vilains',
      'Êtres génétiquement modifiés',
      'Chimères, hybrides génétiques'
    ],
    rules: 'Caractéristiques physiologiques optimisées, pigmentation adaptative.'
  },
  {
    id: 'tax_2_9',
    code: '2.9',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Groupes & Organisations',
    titleEn: 'Collectives & Cohorts',
    items: [
      'Familles, clans, tribus',
      'Équipes, escouades, unités',
      'Communautés, villages, quartiers',
      'Corporations, entreprises, syndicats',
      'Gouvernements, états, empires',
      'Armées, forces de l\'ordre, milices',
      'Sectes, cultes, ordres religieux',
      'ONG, associations, mouvements'
    ],
    rules: 'Insignes héraldiques vectoriels minimalistes brodés au laser.'
  },
  {
    id: 'tax_2_10',
    code: '2.10',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Vêtements & Combinaisons',
    titleEn: 'Technical Suits & Attire',
    items: [
      'Combinaisons techniques monopièces',
      'Tenues de travail, uniformes',
      'Tenues de cérémonie, costumes',
      'Tenues de sport, tenues de combat',
      'Tenues spatiales, scaphandres',
      'Tenues médicales, blouses, gants',
      'Tenues de protection, combinaisons hazmat'
    ],
    rules: 'Blanc perle dominant, découpes ergonomiques soulignées d\'un liséré bleu.'
  },
  {
    id: 'tax_2_11',
    code: '2.11',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Accessoires & Bijoux',
    titleEn: 'Cyber-Jewelry & Adornments',
    items: [
      'Lunettes, visières, casques',
      'Montres, bracelets, bagues',
      'Colliers, pendentifs, amulettes',
      'Sacs, ceintures, étuis',
      'Chaussures techniques, bottes, sandales'
    ],
    rules: 'Anneaux toriques fins en titane ou céramique, pierres holographiques réactives.'
  },
  {
    id: 'tax_2_12',
    code: '2.12',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Expressions & Postures',
    titleEn: 'Expressions, Gestures & Poses',
    items: [
      'Visages (joie, sérénité, focus, calme, contemplation)',
      'Mains, gestes, signes de salut',
      'Postures (debout, assis lévitant, en marche, en apesanteur)',
      'Mouvements (marche, course, saut, danse)',
      'Regards, expressions oculaires'
    ],
    rules: 'Lignes de force douces, équilibre zen et maîtrise émotionnelle.'
  },
  {
    id: 'tax_2_13',
    code: '2.13',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'États & Conditions',
    titleEn: 'Physical & Mental States',
    items: [
      'En bonne santé, régénéré, en stase',
      'Éveillé, en transe méditative, en stase cryogénique',
      'Calme, concentré, lucide',
      'Harmonieux, connecté au réseau'
    ],
    rules: 'Aura bioluminescente légère selon l\'état cognitif.'
  },
  {
    id: 'tax_2_14',
    code: '2.14',
    categoryId: 'personnages',
    categoryTitle: 'HUMANITÉ 2126 // 02',
    title: 'Personnages Mythiques & Légendaires',
    titleEn: 'Mythical Figures & Transcendent Entities',
    items: [
      'Guides spirituels 2126, archontes quantiques',
      'Héros, pionniers de la nouvelle Terre',
      'Entités de conscience pure, messagers solaires'
    ],
    rules: 'Drapés d\'ondes lumineuses et anneaux de résonance flottants.'
  },

  // ==========================================
  // BIOMIMICRY // 03 — FAUNE 2126 & BIOMÉCANIQUE (17 Sous-catégories)
  // ==========================================
  {
    id: 'tax_3_1',
    code: '3.1',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Mammifères',
    titleEn: 'Mammals & Hybrids',
    items: [
      'Félins (lions, tigres, léopards, chats biomécaniques)',
      'Canidés (loups, chiens, renards polaires)',
      'Herbivores (cerfs à ramure supraconductrice, éléphants, chevaux)',
      'Rongeurs (écureuils solaires, castors bio-ingénieurs)',
      'Primates (gorilles, chimpanzés)',
      'Cétacés (baleines émettrices, dauphins hydro-ioniques, orques)',
      'Marsupiaux, chiroptères, pinnipèdes, ursidés'
    ],
    rules: 'Pelage remplacé par des micro-fibres de soie synthétique et squelette de titane affleurant.'
  },
  {
    id: 'tax_3_2',
    code: '3.2',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Oiseaux',
    titleEn: 'Avian Species',
    items: [
      'Rapaces (aigles, faucons, hiboux à yeux de lentille)',
      'Passereaux, colibris à battement magnétique',
      'Échassiers, palmipèdes, perroquets solaires, albatros'
    ],
    rules: 'Plumes solaires thermo-sensibles, bord d\'attaque des ailes en titane satiné.'
  },
  {
    id: 'tax_3_3',
    code: '3.3',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Reptiles & Amphibiens',
    titleEn: 'Reptiles & Amphibians',
    items: [
      'Serpents hydrodynamiques, caméléons à derme holographique',
      'Lézards geckos électrostatiques, tortues marines bouclier',
      'Crocodiles, axolotls à régénération accélérée'
    ],
    rules: 'Écailles géométriques plates biseautées, yeux à iris annulaire bleu.'
  },
  {
    id: 'tax_3_4',
    code: '3.4',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Poissons & Créatures Marines',
    titleEn: 'Marine & Abyssal Creatures',
    items: [
      'Poissons osseux, raies manta lévitantes, requins laminaires',
      'Créatures abyssales à bioluminescence cold-plasma',
      'Méduses pulsantes en verre souple, pieuvres, calmars'
    ],
    rules: 'Nageoires évasées translucides, propulsion magnétique par impulsion douce.'
  },
  {
    id: 'tax_3_5',
    code: '3.5',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Insectes & Arachnides',
    titleEn: 'Insects & Micro-Arachnids',
    items: [
      'Scarabées à carapace d\'iridium, papillons solaires',
      'Abeilles pollinisatrices de précision, libellules',
      'Araignées tisseuses de nano-tubes de carbone'
    ],
    rules: 'Exosquelette iridescent blanc et or, élytres transparents incassables.'
  },
  {
    id: 'tax_3_6',
    code: '3.6',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Crustacés & Mollusques',
    titleEn: 'Crustaceans & Mollusks',
    items: [
      'Crabes, homards cuirassés, nautiles à coquille fractale',
      'Bivalves perliers à bio-cristaux'
    ],
    rules: 'Spirales mathématiques pures, surfaces nacrées polies.'
  },
  {
    id: 'tax_3_7',
    code: '3.7',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Vers & Micro-organismes',
    titleEn: 'Micro-organisms & Bio-purifiers',
    items: [
      'Bactéries dépolluantes, archées thermophiles synthétiques',
      'Protozoaires lumineux, levures régénératrices'
    ],
    rules: 'Structures géodésiques microscopiques auto-assemblées.'
  },
  {
    id: 'tax_3_8',
    code: '3.8',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Créatures Biomécaniques Spécifiques',
    titleEn: 'Pure Biomechanical Creations',
    items: [
      'Créatures à squelette de titane visible',
      'Créatures à derme de fibres optiques',
      'Créatures à nageoires évasées',
      'Créatures à yeux à lentille bleu roi',
      'Créatures à propulsion magnétique',
      'Créatures à camouflage adaptatif'
    ],
    rules: 'Piliers fondateurs Beyond 2126 : titane poli, derme opalescent, zéro bruit mécanique.'
  },
  {
    id: 'tax_3_9',
    code: '3.9',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Hybrides Animal-Machine',
    titleEn: 'Animal-Machine Symbiotes',
    items: [
      'Animaux robotisés, drones animaliers',
      'Animaux augmentés, prothèses animales',
      'Animaux cyborgs, animaux synthétiques',
      'Essaims robotiques biomimétiques'
    ],
    rules: 'Comportement pacifique symbiotique, respect strict du bien-être vivant.'
  },
  {
    id: 'tax_3_10',
    code: '3.10',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Plantes & Végétaux',
    titleEn: 'Flora & Photosynthetic Spans',
    items: [
      'Arbres majestueux (chênes solaires, séquoias géants)',
      'Fleurs bioluminescentes, orchidées quantiques',
      'Plantes carnivores dépolluantes, fougères d\'argent',
      'Algues kelp filtrantes, nénuphars solaires'
    ],
    rules: 'Nervures végétales conductrices d\'énergie douce, feuilles translucides.'
  },
  {
    id: 'tax_3_11',
    code: '3.11',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Champignons & Lichens',
    titleEn: 'Fungi & Bio-networks',
    items: [
      'Mycorhizes communicantes, réseaux fongiques data',
      'Champignons bioluminescents, lichens atmosphériques'
    ],
    rules: 'Pulsations lumineuses rythmées de transmission de données terriennes.'
  },
  {
    id: 'tax_3_12',
    code: '3.12',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Écosystèmes Intégrés',
    titleEn: 'Living Ecosystems',
    items: [
      'Forêts boréales régénérées, jungles de canopée',
      'Savanes préservées, récifs coralliens réparés',
      'Déserts reverdis par géo-ingénierie douce'
    ],
    rules: 'Équilibre parfait faune/flore sans barrières artificielles.'
  },
  {
    id: 'tax_3_13',
    code: '3.13',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Créatures Mythiques Réinterprétées',
    titleEn: 'Reimagined Mythic Fauna',
    items: [
      'Pégases à propulsion magnétique, phénix de plasma froid',
      'Léviathans abyssaux protecteurs de l\'océan'
    ],
    rules: 'Sublimation esthétique high-tech, créatures bienveillantes.'
  },
  {
    id: 'tax_3_14',
    code: '3.14',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Animaux Préhistoriques Réhabilités',
    titleEn: 'Revived Prehistoric Species',
    items: [
      'Mammouths d\'adaptation polaire, ptérosaures lévitants',
      'Plesiosaures de sanctuaires abyssaux'
    ],
    rules: 'Génétique épurée, adaptation au climat 2126.'
  },
  {
    id: 'tax_3_15',
    code: '3.15',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Animaux Domestiques & Compagnons',
    titleEn: 'Domestic Companion Species',
    items: [
      'Chiens compagnons intelligents, chats zen',
      'Oiseaux de chant harmonique, poissons d\'ambiance'
    ],
    rules: 'Compréhension du langage humain, implants de santé préventive invisibles.'
  },
  {
    id: 'tax_3_16',
    code: '3.16',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Animaux de Ferme Éthique',
    titleEn: 'Ethical Sanctuary Animals',
    items: [
      'Bovins, ovins, caprins en pâturage infini protégé',
      'Abeilles en ruches géodésiques d\'observation'
    ],
    rules: 'Zéro exploitation cruelle, cohabitation harmonieuse.'
  },
  {
    id: 'tax_3_17',
    code: '3.17',
    categoryId: 'animaux',
    categoryTitle: 'BIOMIMICRY // 03',
    title: 'Animaux Sauvages Préservés',
    titleEn: 'Protected Wild Beasts',
    items: [
      'Grands fauves, cétacés migrateurs, oiseaux d\'altitude'
    ],
    rules: 'Observation par satellites quantiques sans aucune balise invasive.'
  },

  // ==========================================
  // ARCHITECTURAL // 04 — PAYSAGES & ARCHITECTURE (20 Sous-catégories)
  // ==========================================
  {
    id: 'tax_4_1',
    code: '4.1',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Bâtiments Résidentiels',
    titleEn: 'Residential Dwellings',
    items: [
      'Maisons individuelles monocoques, villas bioclimatiques',
      'Immeubles d\'habitation épurés, tours résidentielles lévitantes',
      'Éco-villages, habitats lacustres sur plots magnétiques'
    ],
    rules: 'Murs thermo-isolants continus, baies vitrées intelligentes à opacité variable.'
  },
  {
    id: 'tax_4_2',
    code: '4.2',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Bâtiments Commerciaux',
    titleEn: 'Commercial & Trade Hubs',
    items: [
      'Bureaux en spires blanches, sièges sociaux monolithiques',
      'Centres commerciaux ouverts végétalisés, galeries de lumière',
      'Hôtels flottants, resorts océaniques'
    ],
    rules: 'Atriums baignés de lumière zénithale, circulation piétonne fluide sans escalators grinçants.'
  },
  {
    id: 'tax_4_3',
    code: '4.3',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Bâtiments Industriels',
    titleEn: 'Industrial & Synthesis Plants',
    items: [
      'Manufactures d\'assemblage automatisées, bio-raffineries',
      'Data-centers sous-marins zéro carbone, silos de matières pures'
    ],
    rules: 'Coques extérieures blanches immaculées, zéro rejet polluant, filtration totale.'
  },
  {
    id: 'tax_4_4',
    code: '4.4',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Bâtiments Institutionnels',
    titleEn: 'Institutional & Cultural Spans',
    items: [
      'Universités et campus ouverts, bibliothèques du savoir mondial',
      'Hôpitaux et centres de régénération cellulaire',
      'Musées holographiques, opéras acoustiques purs',
      'Palais de justice et chambres d\'arbitrage international (ICC style)'
    ],
    rules: 'Colonnes monolithiques stylisées, symbolisme de clarté, marbre synthétique blanc.'
  },
  {
    id: 'tax_4_5',
    code: '4.5',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Bâtiments Religieux & Spirituels',
    titleEn: 'Spiritual Sanctuaries',
    items: [
      'Dômes de contemplation universelle, sanctuaires de silence',
      'Temples de lumière, mémoriaux stellaires'
    ],
    rules: 'Géométrie sacrée épurée, absence de dogme agressif, ouvertures vers les étoiles.'
  },
  {
    id: 'tax_4_6',
    code: '4.6',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Bâtiments de Protection',
    titleEn: 'Civil Defense & Shield Bunkers',
    items: [
      'Centres de coordination météorologique, abris de tempête solaire',
      'Tours de guet atmosphérique, bases de secours'
    ],
    rules: 'Structures géodésiques renforcées par champ de force déflecteur.'
  },
  {
    id: 'tax_4_7',
    code: '4.7',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Architecture Futuriste Pure',
    titleEn: 'Pure 2126 Futuristic Spans',
    items: [
      'Tours monocoques monolithiques',
      'Stations spatiales toriques',
      'Dômes en verre fumé',
      'Structures lévitantes, cités flottantes',
      'Cités sous-marines, habitats abyssaux',
      'Cités orbitales, colonies spatiales',
      'Arcologies, villes verticales',
      'Dômes géodésiques, biosphères'
    ],
    rules: 'Les piliers cardinaux : torus en lévitation, découpes en S, verre fumé, blanc clinique.'
  },
  {
    id: 'tax_4_8',
    code: '4.8',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Infrastructures de Transport',
    titleEn: 'Transit & Ribbon Networks',
    items: [
      'Rubans routiers supraconducteurs',
      'Gares de lévitation magnétique, aéroports pour navettes suborbitales',
      'Ponts haubanés en polymère transparent, viaducs aériens',
      'Ascenseurs spatiaux, catapultes magnétiques'
    ],
    rules: 'Lignes de flux lumineuses bleues, zéro rail mécanique grinçant, circulation inaudible.'
  },
  {
    id: 'tax_4_9',
    code: '4.9',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Infrastructures Énergétiques',
    titleEn: 'Energy Grids & Generators',
    items: [
      'Centrales à fusion inertielle propre, fermes solaires orbitales',
      'Stations de recharge par induction atmosphérique, hydroliennes calmes'
    ],
    rules: 'Pylônes effilés organiques, distribution d\'énergie sans fil de surface.'
  },
  {
    id: 'tax_4_10',
    code: '4.10',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Infrastructures de Communication',
    titleEn: 'Orbital & Terrestrial Comms',
    items: [
      'Spire relais quantique, dômes récepteurs de signaux profonds',
      'Piliers de synchronisation de réseau mondial'
    ],
    rules: 'Antennes intégrées dans le bâti sans mâts métalliques encombrants.'
  },
  {
    id: 'tax_4_11',
    code: '4.11',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Paysages Naturels Préservés',
    titleEn: 'Pristine Natural Landscapes',
    items: [
      'Montagnes, sommets majestueux, vallées glaciaires restaurées',
      'Canyons, plateaux désertiques apaisés, toundras arctiques',
      'Lacs miroirs, chutes d\'eau pures, archipels coralliens'
    ],
    rules: 'Nature inviolée, intégration architecturale sous-terraine ou suspendue.'
  },
  {
    id: 'tax_4_12',
    code: '4.12',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Paysages Urbains 2126',
    titleEn: 'Urban Cityscapes 2126',
    items: [
      'Métropoles vertes sans voitures thermiques',
      'Esplanades minérales blanches, parvis piétons bordés d\'eau',
      'Toits terrasses végétalisés reliés par passerelles légères'
    ],
    rules: 'Rapport sol/espace généreux, air pur, zéro panneau publicitaire clignotant.'
  },
  {
    id: 'tax_4_13',
    code: '4.13',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Paysages Agricoles Circulaires',
    titleEn: 'Circular Agriscapes',
    items: [
      'Tours agricoles verticales, vergers bio-régénératifs',
      'Rizières en terrasses automatisées, serres hydroponiques d\'altitude'
    ],
    rules: 'Rendement optimisé sans pesticides chimiques, eau recyclée à 100%.'
  },
  {
    id: 'tax_4_14',
    code: '4.14',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Paysages Souterrains & Biosphères',
    titleEn: 'Subterranean & Geo-Habitats',
    items: [
      'Cités sous-terre bioclimatiques, galeries cristallines',
      'Atriums sous verre éclairés par puits de lumière à miroirs solaires'
    ],
    rules: 'Température constante naturelle, absence de claustrophobie par volumes généreux.'
  },
  {
    id: 'tax_4_15',
    code: '4.15',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Paysages Extrêmes & Planétaires',
    titleEn: 'Extreme & Off-World Landscapes',
    items: [
      'Bases lunaires au pôle sud, dômes martiens de terraformation',
      'Stations de recherche dans les tempêtes de glace'
    ],
    rules: 'Résistance aux rayonnements cosmiques, coques gonflables en régolithe vitrifié.'
  },
  {
    id: 'tax_4_16',
    code: '4.16',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Paysages Imaginaires & Oniriques',
    titleEn: 'Visionary & Utopian Landscapes',
    items: [
      'Îles volantes retenues par champs magnétiques',
      'Cités de cristal flottant sur l\'océan chaud'
    ],
    rules: 'Physique optimisée, beauté géométrique apaisante.'
  },
  {
    id: 'tax_4_17',
    code: '4.17',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Éléments Naturels Maîtrisés',
    titleEn: 'Atmospheric Phenomena',
    items: [
      'Ciels purs, aurores boréales régulées, brumes matinales rafraîchissantes',
      'Arcs-en-ciel spectraux, fontaines d\'eau pure en circuit fermé'
    ],
    rules: 'Harmonie avec les saisons, pas de modification climatique brutale.'
  },
  {
    id: 'tax_4_18',
    code: '4.18',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Aménagements & Jardins Zen',
    titleEn: 'Zen Gardens & Watercourses',
    items: [
      'Jardins d\'eau calmes, miroirs d\'eau en ardoise blanche',
      'Pieds d\'arbres en anneaux de titane poli, passerelles courbes suspendues'
    ],
    rules: 'Asymétrie étudiée, contemplation et calme sonore.'
  },
  {
    id: 'tax_4_19',
    code: '4.19',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Architecture Intérieure Épurée',
    titleEn: 'Interior Architecture (Fluid Minimalism)',
    items: [
      'Salons ouverts sans cloisons massives, plafonds acoustiques continus',
      'Niches lumineuses encastrées, escaliers hélicoïdaux suspendus sans contremarches'
    ],
    rules: 'Matériaux chauds et neutres, absence totale d\'encombrement visuel.'
  },
  {
    id: 'tax_4_20',
    code: '4.20',
    categoryId: 'paysages',
    categoryTitle: 'ARCHITECTURAL // 04',
    title: 'Lieux de Mémoire & Patrimoine Préservé',
    titleEn: 'Heritage Spans & Memorials',
    items: [
      'Monuments historiques protégés sous cloches atmosphériques',
      'Mémoriaux de la transition écologique de l\'humanité'
    ],
    rules: 'Respect absolu de l\'histoire terrienne, mise en valeur par lumière douce.'
  }
];

/**
 * Helper to retrieve subcategories for a given category
 */
export function getTaxonomySubcategoriesByCategory(categoryId: 'objets' | 'personnages' | 'animaux' | 'paysages') {
  return UNIVERSAL_TAXONOMY_2126.filter(sc => sc.categoryId === categoryId);
}

/**
 * Helper to search taxonomy items across all 71 subcategories
 */
export function searchTaxonomyItems(query: string): TaxonomySubCategory[] {
  if (!query || !query.trim()) return UNIVERSAL_TAXONOMY_2126;
  const q = query.toLowerCase().trim();
  return UNIVERSAL_TAXONOMY_2126.filter(sc => {
    return (
      sc.title.toLowerCase().includes(q) ||
      sc.titleEn.toLowerCase().includes(q) ||
      sc.code.includes(q) ||
      sc.items.some(item => item.toLowerCase().includes(q))
    );
  });
}
