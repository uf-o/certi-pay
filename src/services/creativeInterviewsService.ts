import {
  CreativeInterview,
  QuestionDefinition,
  QuestionCategory,
  InterviewAnswer,
  InterviewComment
} from '../types/creativeInterview.js';

export const QUESTIONS_BANK: QuestionDefinition[] = [
  {
    id: 'career_start',
    order: 1,
    categoryLabel: 'Origines & Déclic',
    categoryLabelEn: 'Origins & Spark',
    variationsFr: [
      "Comment vous êtes-vous retrouvé(e) à faire cette activité créative ? Racontez-nous le déclic ou le chemin qui vous y a mené.",
      "Quel a été le point de départ de votre aventure dans ce métier créatif ? Comment tout a véritablement commencé pour vous ?",
      "D'où vient cette passion pour votre discipline créative et quel a été l'élément déclencheur qui vous a poussé(e) à en faire votre métier ?",
      "Par quel enchaînement d'événements insolites ou évidents vous êtes-vous lancé(e) dans cette pratique artistique ?"
    ],
    variationsEn: [
      "How did you end up pursuing this creative career? Tell us about the spark or journey that led you here.",
      "What was the starting point of your creative path? How did it all begin for you?",
      "Where does your creative passion come from, and what was the turning point that made you turn it into your craft?",
      "Through what series of unexpected or natural events did you dive into this creative discipline?"
    ],
    placeholderFr: "Ex: J'ai commencé adolescent en bricolant des maquettes sur l'ordinateur familial, puis lors d'un stage...",
    placeholderEn: "E.g.: I started as a teenager experimenting on my family computer, then during an internship...",
    hintFr: "Partagez votre déclic initial, vos premières expérimentations et ce qui a rendu ce choix inévitable.",
    hintEn: "Share your initial spark, first experiments, and what made this path inevitable.",
    type: 'textarea',
    required: true
  },
  {
    id: 'what_they_love',
    order: 2,
    categoryLabel: 'Passion & Cœur du Métier',
    categoryLabelEn: 'Passion & Core of Craft',
    variationsFr: [
      "Qu'est-ce que vous aimez le plus dans votre métier créatif au quotidien ?",
      "Quelle est la facette de votre travail créatif qui vous procure la plus intense satisfaction ?",
      "Si vous deviez résumer ce qui vous fait vibrer chaque matin quand vous ouvrez vos outils de travail, ce serait quoi ?",
      "Qu'est-ce qui vous passionne le plus profondément dans l'acte de créer au sein de votre discipline ?"
    ],
    variationsEn: [
      "What do you love most about your creative profession day-to-day?",
      "Which aspect of your creative work gives you the deepest sense of fulfillment?",
      "If you had to summarize what makes you excited every morning when opening your tools, what would it be?",
      "What fascinates you the most about the very act of creating in your field?"
    ],
    placeholderFr: "Ex: Le moment magique où une idée abstraite se concrétise sous mes yeux et résonne immédiatement avec le public...",
    placeholderEn: "E.g.: That magical moment when an abstract concept materializes into a tangible piece and connects...",
    hintFr: "Décrivez ce qui vous motive en profondeur, au-delà du simple aspect technique.",
    hintEn: "Describe what drives you from within, beyond pure technical execution.",
    type: 'textarea',
    required: true
  },
  {
    id: 'daily_routine',
    order: 3,
    categoryLabel: 'Journée Type & Rythme',
    categoryLabelEn: 'Daily Routine & Rhythm',
    variationsFr: [
      "Comment se déroule concrètement une journée habituelle de travail pour vous ?",
      "À quoi ressemble une journée type dans votre studio ou espace de travail, du matin jusqu'au soir ?",
      "Décrivez-nous votre routine de travail ordinaire : comment organisez-vous vos heures de recherche, de création et de finalisation ?",
      "Quel est votre tempo quotidien en tant que créatif : vos rituels, vos plages de concentration et votre façon d'enchaîner les projets ?"
    ],
    variationsEn: [
      "How does a typical working day unfold for you, from morning to evening?",
      "What does a standard day look like in your studio or workspace?",
      "Describe your day-to-day creative routine: how do you structure research, production, and final deliverables?",
      "What is your daily rhythm as a creator: rituals, deep work focus blocks, and project pacing?"
    ],
    placeholderFr: "Ex: Je commence vers 8h par un café et 30 min de veille visuelle sans écran bleu, puis 3h de deep work sans distraction...",
    placeholderEn: "E.g.: I start around 8 AM with coffee and 30 min of visual moodboarding, followed by a 3-hour deep work block...",
    hintFr: "Rituels matinaux, organisation du temps, pauses, moments de pic créatif.",
    hintEn: "Morning rituals, time management, breaks, creative peak hours.",
    type: 'textarea',
    required: true
  },
  {
    id: 'struggles',
    order: 4,
    categoryLabel: 'Défis & Obstacles',
    categoryLabelEn: 'Challenges & Struggles',
    variationsFr: [
      "Quelles ont été les plus grandes difficultés ou obstacles rencontrés dans votre carrière créative ?",
      "Tout n'est pas toujours linéaire : quels défis majeurs, doutes ou blocages avez-vous dû affronter pour progresser ?",
      "Quels ont été vos moments les plus rudes en tant que créateur (finances, syndrome de l'imposteur, clients, surmenage) et qu'en avez-vous tiré ?",
      "Quelles réalités difficiles de ce milieu avez-vous expérimentées et comment avez-vous réussi à tenir le cap ?"
    ],
    variationsEn: [
      "What were the hardest challenges or roadblocks you have faced in your creative career?",
      "Creativity is rarely linear: what major doubts, plateaus, or hurdles did you have to overcome?",
      "What were your toughest moments as a creator (finances, impostor syndrome, difficult clients, burnout) and what did you learn?",
      "Which tough realities of the creative industry did you experience firsthand and how did you stay on course?"
    ],
    placeholderFr: "Ex: Au début, l'incertitude des paiements à 60 jours et le sentiment d'illégitimité m'ont pesé. J'ai dû apprendre à valoriser mes tarifs...",
    placeholderEn: "E.g.: Early on, payment delays and impostor syndrome were tough. Learning to price my craft properly took years...",
    hintFr: "Soyez sincère : ces retours aident énormément les créateurs qui débutent.",
    hintEn: "Be genuine: these real insights help fellow creators navigate early struggles.",
    type: 'textarea',
    required: true
  },
  {
    id: 'inspiration_sources',
    order: 5,
    categoryLabel: 'Sources d’Inspiration',
    categoryLabelEn: 'Sources of Inspiration',
    variationsFr: [
      "Où puisiez-vous votre inspiration au quotidien ?",
      "Quelles sont vos nourritures créatives secrètes : voyages, nature, architecture, livres, cinéma ou sons du quotidien ?",
      "Quand la page blanche menace ou qu'un nouveau brief arrive, vers quelles sources ou quels rituels vous tournez-vous pour vous inspirer ?",
      "D'où jaillissent vos meilleures idées : dans le calme, le chaos urbain, la contemplation ou l'analyse méthodique ?"
    ],
    variationsEn: [
      "Where do you draw your daily inspiration from?",
      "What fuels your creative soul: travels, raw nature, architecture, books, cinema, or everyday street textures?",
      "When creative block looms or a fresh brief lands, what sources or rituals do you rely on for inspiration?",
      "Where do your greatest ideas emerge: silence, urban density, contemplation, or systematic analysis?"
    ],
    placeholderFr: "Ex: J'écoute beaucoup d'ambient japonais des années 80, je collectionne des livres de design industriel et j'observe les motifs urbains...",
    placeholderEn: "E.g.: I listen to 80s Japanese ambient music, collect industrial design monographs, and take long exploratory walks...",
    hintFr: "Citez des sources concrètes, des disciplines transversales ou des lieux inspirants.",
    hintEn: "Mention tangible sources, cross-disciplinary influences, or inspiring spaces.",
    type: 'textarea',
    required: true
  },
  {
    id: 'three_favorite_artists',
    order: 6,
    categoryLabel: '3 Artistes Favoris',
    categoryLabelEn: '3 Favorite Artists',
    variationsFr: [
      "Qui sont vos 3 artistes préférés (toutes disciplines confondues) qui vous influencent le plus ?",
      "Citez 3 créateurs, musiciens, designers ou visionnaires dont le travail vous bouleverse et vous inspire constamment.",
      "Quels sont les 3 artistes phares dont l'œuvre a forgé votre regard et continue d'alimenter votre créativité ?",
      "Si vous deviez emporter les créations de 3 artistes seulement sur une île déserte pour nourrir votre pratique, qui choisiriez-vous ?"
    ],
    variationsEn: [
      "Who are your 3 favorite artists (across any discipline) that influence you the most?",
      "Name 3 creators, musicians, designers, or visionaries whose work constantly blows your mind.",
      "Which 3 master artists have shaped your creative vision and continue to inspire your work?",
      "If you could only keep works from 3 artists to fuel your creativity forever, who would they be?"
    ],
    placeholderFr: "Ex: 1) Ryuichi Sakamoto pour la pureté acoustique, 2) Syd Mead pour le design futuriste, 3) Zaha Hadid pour l'audace géométrique...",
    placeholderEn: "E.g.: 1) Ryuichi Sakamoto for acoustic minimalism, 2) Syd Mead for futuristic visions, 3) Zaha Hadid for fluid geometry...",
    hintFr: "Expliquez en une phrase ce que chacun d'eux apporte à votre vision.",
    hintEn: "Add a brief line explaining what each brings to your perspective.",
    type: 'textarea',
    required: true
  },
  {
    id: 'certified_knowledge',
    order: 7,
    categoryLabel: 'Relation avec CERTIFIED',
    categoryLabelEn: 'Relation with CERTIFIED',
    variationsFr: [
      "Est-ce que vous connaissez et utilisez déjà l'application CERTIFIED ?",
      "Quelle est votre découverte ou utilisation de l'application CERTIFIED dans votre pratique ?",
      "Avez-vous déjà testé le portail CERTIFIED (Market, Pay Hub, Médiathèque) et qu'en pensez-vous ?",
      "Comment avez-vous découvert CERTIFIED et quel usage en faites-vous actuellement ?"
    ],
    variationsEn: [
      "Do you know and already use the CERTIFIED application in your work?",
      "How did you discover or how do you currently use the CERTIFIED platform?",
      "Have you explored the CERTIFIED ecosystem (Market briefs, Pay Hub, Media Library) and what is your impression?",
      "What is your current relationship with CERTIFIED: active user, curious explorer, or fresh discovery?"
    ],
    placeholderFr: "Ex: Oui, j'ai découvert CERTIFIED via les écoles partenaires et j'utilise le workflow Market pour structurer mes livrables...",
    placeholderEn: "E.g.: Yes, I discovered CERTIFIED through partner schools and actively use the Market workflow to structure briefs...",
    hintFr: "Parlez de votre ressenti, de vos fonctionnalités préférées ou de votre première impression.",
    hintEn: "Mention your experience, favorite tools, or first impressions.",
    type: 'textarea',
    required: true
  },
  {
    id: 'monetization_impact',
    order: 8,
    categoryLabel: 'Impact de la Rémunération Zero-Fee',
    categoryLabelEn: 'Zero-Fee Remuneration Impact',
    variationsFr: [
      "Est-ce que si vous aviez une appli qui vous rémunère directement comme CERTIFIED le fait (0.00% de frais, missions réelles, virement P2P immédiat), ça vous arrangerait dans votre carrière ?",
      "En quoi une plateforme qui vous rémunère intégralement sans commission (0.00% Zero-Fee) comme CERTIFIED changerait-elle votre quotidien financier ?",
      "Avoir une application qui sécurise vos honoraires créatifs à 100% sans intermédiaire prédateur : en quoi cela arrangerait-il votre indépendance créative ?",
      "Est-ce que le modèle de rémunération directe et garantie de CERTIFIED représente une solution à ce qui manque le plus aux créatifs aujourd'hui ?"
    ],
    variationsEn: [
      "Would having an app that pays you directly and fully like CERTIFIED does (0.00% fees, real corporate briefs, instant P2P settlement) help your creative career?",
      "How would a platform that transfers 100% of your earnings with zero commission change your financial peace of mind?",
      "Securing your creative fees with zero intermediary deduction: how would this model empower your independence?",
      "Does CERTIFIED's direct, guaranteed settlement model address the biggest missing piece for freelance creators today?"
    ],
    placeholderFr: "Ex: Ce serait une libération totale. Perdre 20% de commission sur les plateformes classiques est décourageant. Recevoir 100% de sa valeur change la donne...",
    placeholderEn: "E.g.: It would be a complete game changer. Losing 20% commission on traditional freelance platforms is frustrating...",
    hintFr: "Exprimez librement votre vision d'une rémunération juste pour les créatifs.",
    hintEn: "Share your honest perspective on fair, direct creator remuneration.",
    type: 'textarea',
    required: true
  },
  {
    id: 'instagram_handle',
    order: 9,
    categoryLabel: 'Drop Instagram',
    categoryLabelEn: 'Drop Instagram',
    variationsFr: [
      "Quel est votre nom d'utilisateur Instagram (@handle) pour que la communauté et les marques puissent vous découvrir et vous contacter ?",
      "Drop your Instagram handle ! Où peut-on admirer vos travaux et suivre vos coulisses sur Instagram ?",
      "Partagez votre compte Instagram officiel (@) pour connecter avec le réseau des créatifs et clients CERTIFIED :",
      "Sous quel identifiant Instagram la communauté peut-elle vous suivre, liker vos projets et vous envoyer des briefs ?"
    ],
    variationsEn: [
      "What is your Instagram username (@handle) so the community and brands can discover your portfolio and connect?",
      "Drop your Instagram handle! Where can people admire your creations and follow behind-the-scenes on Insta?",
      "Share your official Instagram handle (@) to connect with the CERTIFIED creator and client network:",
      "Under which Instagram username can the community follow your journey and send you collaborative briefs?"
    ],
    placeholderFr: "@votre_compte_creatif",
    placeholderEn: "@your_creative_handle",
    hintFr: "Entrez votre @handle Instagram (ex: @nomcreatif). Il sera cliquable dans votre interview.",
    hintEn: "Enter your Instagram @handle (e.g., @creativename). It will be linked in your published interview.",
    type: 'text',
    required: true
  }
];

export const INITIAL_INTERVIEWS_SEED: CreativeInterview[] = [
  {
    id: 'interview-elena-vance-sound',
    creatorName: 'Elena Vance',
    creativeRole: 'Sound Designer & Compositrice Immersive',
    creativeField: 'audio',
    country: 'France',
    city: 'Lyon / Nomade',
    avatarSeed: 'EV',
    instagram: '@elena_soundscapes',
    createdAt: '2026-09-24T14:30:00Z',
    readTimeMinutes: 5,
    featuredQuote: "Quand un son spatialisé prend corps dans un casque et fait frissonner sans un mot, c'est là que réside la magie absolue de mon métier.",
    verified: true,
    likesCount: 142,
    comments: [
      {
        id: 'c-1',
        authorName: 'Marc Dubreuil',
        authorRole: 'Directeur Audio',
        text: 'Superbe interview Elena ! Ton approche de la spatialisation binaurale résonne tellement avec nos projets chez Eagle Sound.',
        createdAt: '2026-09-25T09:12:00Z'
      },
      {
        id: 'c-2',
        authorName: 'Kenji Sato',
        authorRole: 'Game Dev',
        text: 'Mentionner Ryuichi Sakamoto et Hildur Guðnadóttir dans la même phrase... Tu as tout compris au design sonore cinématique !',
        createdAt: '2026-09-25T18:45:00Z'
      }
    ],
    answers: [
      {
        questionId: 'career_start',
        questionLabel: "Comment vous êtes-vous retrouvé(e) à faire cette activité créative ? Racontez-nous le déclic ou le chemin qui vous y a mené.",
        answer: "J'ai grandi entourée d'instruments et d'ordinateurs. Le véritable choc esthétique est survenu lors d'un atelier étudiant où j'ai dû concevoir l'univers acoustique d'un court-métrage de science-fiction sans dialogue. En enregistrant les bruits de métaux frottés contre du verre et en les étirant dans mon séquenceur, j'ai compris que le son possédait une charge émotionnelle plus directe que l'image seule. C'est devenu une obsession vitale."
      },
      {
        questionId: 'what_they_love',
        questionLabel: "Qu'est-ce que vous aimez le plus dans votre métier créatif au quotidien ?",
        answer: "Cette seconde précise où une matière brute — un enregistrement de terrain d'une rame de métro ou le souffle d'un synthétiseur analogique — se métamorphose en une signature sonore vivante. J'adore sculpter l'invisible : faire ressentir la solitude, l'angoisse ou l'extase à quelqu'un simplement grâce à des fréquences et des résonances choisies avec rigueur."
      },
      {
        questionId: 'daily_routine',
        questionLabel: "Comment se déroule concrètement une journée habituelle de travail pour vous ?",
        answer: "Réveil à 7h30, premier café noir en silence absolu pour nettoyer mes oreilles. De 8h30 à 12h, c'est mon bloc sacré de deep work : composition ou synthèse modulaire sans téléphone ni emails. Après un déjeuner léger et une marche de 45 minutes pour réinitialiser mon écoute, l'après-midi est dédiée au mixage, aux retours briefs et aux exports haute résolution. Le soir, je coupe souvent les écrans pour lire ou écouter de l'ambient sur enceintes à faible volume."
      },
      {
        questionId: 'struggles',
        questionLabel: "Quelles ont été les plus grandes difficultés ou obstacles rencontrés dans votre carrière créative ?",
        answer: "Au début, le manque de considération financière pour le son par rapport à l'image m'a souvent révoltée. Les clients arrivaient avec des budgets consommés à 95% par la vidéo et s'attendaient à ce que la bande-son soit un accessoire bradé. J'ai aussi traversé une période de fatigue auditive intense en enchaînant des projets mal calibrés. J'ai dû apprendre à refuser les compromis au rabais et à imposer mes conditions de travail."
      },
      {
        questionId: 'inspiration_sources',
        questionLabel: "Où puisiez-vous votre inspiration au quotidien ?",
        answer: "Dans les friches industrielles, les tunnels d'aéroports, l'acoustique singulière des cathédrales brutales et le ressac nocturne. J'emporte toujours un petit enregistreur stéréo de poche dans mon sac à dos. La nature et la mécanique urbaine génèrent des textures que nul algorithme ne peut égaler."
      },
      {
        questionId: 'three_favorite_artists',
        questionLabel: "Qui sont vos 3 artistes préférés (toutes disciplines confondues) qui vous influencent le plus ?",
        answer: "1) Ryuichi Sakamoto — pour son humilité légendaire, sa philosophie du silence et sa façon de dialoguer avec les éléments. 2) Hildur Guðnadóttir — pour sa capacité inouïe à extraire une noirceur viscérale et lumineuse d'un violoncelle. 3) Syd Mead — pour sa rigueur d'ingénieur visionnaire appliquée au design conceptuel futuriste."
      },
      {
        questionId: 'certified_knowledge',
        questionLabel: "Est-ce que vous connaissez et utilisez déjà l'application CERTIFIED ?",
        answer: "Oui ! J'ai découvert la plateforme via l'écosystème Eagle Sound School. J'utilise la section Audiothèque et le générateur de projets pour cibler des marques qui ont un vrai besoin de signature sonore internationale. C'est l'un des rares endroits où le son est traité comme un actif stratégique majeur."
      },
      {
        questionId: 'monetization_impact',
        questionLabel: "Est-ce que si vous aviez une appli qui vous rémunère directement comme CERTIFIED le fait (0.00% de frais, missions réelles, virement P2P immédiat), ça vous arrangerait dans votre carrière ?",
        answer: "Ça m'arrange à un point que vous n'imaginez même pas. Perdre entre 15% et 25% sur les plateformes de freelances traditionnelles en attendant 45 jours d'être payée par virement bancaire archaïque, c'était devenu une purge. Le protocole 0% de commission et le règlement direct P2P de CERTIFIED restaurent la dignité économique du travailleur créatif."
      },
      {
        questionId: 'instagram_handle',
        questionLabel: "Quel est votre nom d'utilisateur Instagram (@handle) pour que la communauté et les marques puissent vous découvrir et vous contacter ?",
        answer: "@elena_soundscapes"
      }
    ]
  },
  {
    id: 'interview-malik-ndiaye-3d',
    creatorName: 'Malik Ndiaye',
    creativeRole: 'Concept Artist 3D & Architecte Cybernétique',
    creativeField: 'visual_3d',
    country: 'Sénégal / Japon',
    city: 'Dakar & Tokyo',
    avatarSeed: 'MN',
    instagram: '@malik_hardmesh',
    createdAt: '2026-09-23T11:15:00Z',
    readTimeMinutes: 6,
    featuredQuote: "L'avenir n'est pas froid ni gris : il fusionne la chaleur des terres ancestrales et la précision chirurgicale de la robotique avancée.",
    verified: true,
    likesCount: 189,
    comments: [
      {
        id: 'c-3',
        authorName: 'Sarah Belkacem',
        authorRole: 'Lead 3D WRLD',
        text: 'Tes concepts de véhicules monocoques sont tout simplement lunaires Malik. Très fier de voir cette interview ici !',
        createdAt: '2026-09-24T08:30:00Z'
      }
    ],
    answers: [
      {
        questionId: 'career_start',
        questionLabel: "Comment vous êtes-vous retrouvé(e) à faire cette activité créative ? Racontez-nous le déclic ou le chemin qui vous y a mené.",
        answer: "J'ai débuté par le dessin papier traditionnel à Dakar. Lors de mes études d'ingénierie mécanique, j'ai installé Blender un soir par curiosité pour modéliser une coque de drone. Voir mes croquis se transformer en géométrie 3D avec ombres et réflexions en temps réel a été un choc irrémédiable. J'ai bifurqué corps et âme vers l'art conceptuel 3D et le hard-surface design."
      },
      {
        questionId: 'what_they_love',
        questionLabel: "Qu'est-ce que vous aimez le plus dans votre métier créatif au quotidien ?",
        answer: "Le sentiment d'inventer des objets qui n'existent pas encore mais dont la crédibilité industrielle saute aux yeux. J'aime concevoir des vaisseaux, des structures architecturales et des prothèses robotiques où chaque jointure a une fonction cinématique précise."
      },
      {
        questionId: 'daily_routine',
        questionLabel: "Comment se déroule concrètement une journée habituelle de travail pour vous ?",
        answer: "Je travaille en deux blocs synchronisés sur les fuseaux Dakar/Tokyo. Matin : 3D CAD et sculpture sous ZBrush. Après-midi : shading, texturing photoréaliste et éclairage de scène sous Unreal Engine. Soir : archivage des specs techniques et discussions directes avec les équipes de développement."
      },
      {
        questionId: 'struggles',
        questionLabel: "Quelles ont été les plus grandes difficultés ou obstacles rencontrés dans votre carrière créative ?",
        answer: "Vivre en Afrique de l'Ouest et devoir sans cesse prouver à des clients occidentaux que notre équipement, notre rigueur et notre fibre visuelle dépassent les standards. Les blocages bancaires internationaux pour recevoir des devises fortes étaient aussi un cauchemar absolu avant l'arrivée des protocoles P2P."
      },
      {
        questionId: 'inspiration_sources',
        questionLabel: "Où puisiez-vous votre inspiration au quotidien ?",
        answer: "Les motifs textiles traditionnels mandingues, l'architecture brutaliste des années 70, la faune sous-marine bioluminescente et les lignes d'assemblage aéronautiques de pointe."
      },
      {
        questionId: 'three_favorite_artists',
        questionLabel: "Qui sont vos 3 artistes préférés (toutes disciplines confondues) qui vous influencent le plus ?",
        answer: "1) Vitaly Bulgarov — pour sa virtuosité hard-surface robotique incomparable. 2) Zaha Hadid — pour la transcendance de la courbe spatiale. 3) Katsuhiro Otomo — pour sa vision architecturale monumentale dans Akira."
      },
      {
        questionId: 'certified_knowledge',
        questionLabel: "Est-ce que vous connaissez et utilisez déjà l'application CERTIFIED ?",
        answer: "Absolument. Je suis très actif sur la Médiathèque 3D et j'utilise le workflow de Discovery pour proposer des prototypes 3D aux entreprises de la tech industrielle. L'interaction entre WRLD Image School et CERTIFIED est un tremplin formidable."
      },
      {
        questionId: 'monetization_impact',
        questionLabel: "Est-ce que si vous aviez une appli qui vous rémunère directement comme CERTIFIED le fait (0.00% de frais, missions réelles, virement P2P immédiat), ça vous arrangerait dans votre carrière ?",
        answer: "C'est une révolution vitale pour les créatifs du Sud global et les nomades numériques. Zéro commission déduite, conversion immédiate en monnaies stables et solde garanti sans paperasse bloquante : c'est exactement ce qui nous permet d'être des entrepreneurs souverains."
      },
      {
        questionId: 'instagram_handle',
        questionLabel: "Quel est votre nom d'utilisateur Instagram (@handle) pour que la communauté et les marques puissent vous découvrir et vous contacter ?",
        answer: "@malik_hardmesh"
      }
    ]
  },
  {
    id: 'interview-vanessa-fontaine-art-direction',
    creatorName: 'Vanessa Fontaine',
    creativeRole: 'Directrice Artistique & Brand Architect',
    creativeField: 'direction_artistique',
    country: 'Belgique / Portugal',
    city: 'Bruxelles & Lisbonne',
    avatarSeed: 'VF',
    instagram: '@vanessa.fontaine.studio',
    createdAt: '2026-09-22T16:00:00Z',
    readTimeMinutes: 4,
    featuredQuote: "Une marque sans âme graphique n'est qu'un logo sur une facture. Une marque certifiée devient un repère culturel inoubliable.",
    verified: true,
    likesCount: 98,
    comments: [
      {
        id: 'c-4',
        authorName: 'Antoine Morel',
        authorRole: 'Stratège Brand',
        text: 'Totalement d’accord sur le fait de redéfinir la valeur avant de négocier le tarif. Très inspirant !',
        createdAt: '2026-09-23T10:05:00Z'
      }
    ],
    answers: [
      {
        questionId: 'career_start',
        questionLabel: "Comment vous êtes-vous retrouvé(e) à faire cette activité créative ? Racontez-nous le déclic ou le chemin qui vous y a mené.",
        answer: "Fille d'imprimeur et de typographe, j'ai passé mon enfance à sentir l'encre fraîche sur du papier couché. Quand le numérique a tout envahi, j'ai voulu réconcilier cette physicalité de la belle lettre avec la puissance des interfaces web contemporaines. La direction artistique s'est imposée d'elle-même."
      },
      {
        questionId: 'what_they_love',
        questionLabel: "Qu'est-ce que vous aimez le plus dans votre métier créatif au quotidien ?",
        answer: "Épurer le bruit. Prendre une entreprise confuse qui ne sait pas exprimer sa force, et lui bâtir un univers typographique, visuel et conceptuel si limpide qu'il devient immédiatement indiscutable."
      },
      {
        questionId: 'daily_routine',
        questionLabel: "Comment se déroule concrètement une journée habituelle de travail pour vous ?",
        answer: "Matinée réservée à la curation éditoriale, aux moodboards et à la sélection typographique. Après-midi en création pure sur Figma et Illustrator. Fin de journée dédiée aux échanges de stratégie avec les fondateurs d'entreprises."
      },
      {
        questionId: 'struggles',
        questionLabel: "Quelles ont été les plus grandes difficultés ou obstacles rencontrés dans votre carrière créative ?",
        answer: "Faire comprendre que le design graphique n'est pas de la simple décoration mais de la haute valeur économique. Vaincre le syndrome de l'imposteur face aux grosses agences parisiennes et new-yorkaises m'a pris cinq ans."
      },
      {
        questionId: 'inspiration_sources',
        questionLabel: "Où puisiez-vous votre inspiration au quotidien ?",
        answer: "Les affiches modernistes suisses des années 50, les couvertures de disques de jazz Blue Note, les façades d'azulejos portugais et les magazines de typographie expérimentale."
      },
      {
        questionId: 'three_favorite_artists',
        questionLabel: "Qui sont vos 3 artistes préférés (toutes disciplines confondues) qui vous influencent le plus ?",
        answer: "1) Josef Müller-Brockmann — le maître absolu de la grille suisse. 2) Peter Saville — pour son génie graphique avec Factory Records. 3) Virgil Abloh — pour avoir dynamité les frontières entre streetwear, luxe et design industriel."
      },
      {
        questionId: 'certified_knowledge',
        questionLabel: "Est-ce que vous connaissez et utilisez déjà l'application CERTIFIED ?",
        answer: "Oui, je l'ai découverte via la recommandation d'un ami développeur. La charte graphique Bleu Roi & Blanc de l'appli et son refus des compromis m'ont tout de suite séduite. Je recommande régulièrement l'outil aux indépendants que j'accompagne."
      },
      {
        questionId: 'monetization_impact',
        questionLabel: "Est-ce que si vous aviez une appli qui vous rémunère directement comme CERTIFIED le fait (0.00% de frais, missions réelles, virement P2P immédiat), ça vous arrangerait dans votre carrière ?",
        answer: "Absolument. En tant que nomade entre Lisbonne et Bruxelles, avoir une plateforme qui gère les virements sans friction ni ponction de 20% est le critère numéro un de liberté professionnelle."
      },
      {
        questionId: 'instagram_handle',
        questionLabel: "Quel est votre nom d'utilisateur Instagram (@handle) pour que la communauté et les marques puissent vous découvrir et vous contacter ?",
        answer: "@vanessa.fontaine.studio"
      }
    ]
  }
];

const STORAGE_KEY = 'certified_creative_interviews_v3';
const LIKES_KEY = 'certified_user_liked_interviews_v3';

export const getStoredInterviews = (): CreativeInterview[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_INTERVIEWS_SEED));
      return INITIAL_INTERVIEWS_SEED;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_INTERVIEWS_SEED));
      return INITIAL_INTERVIEWS_SEED;
    }
    return parsed;
  } catch (err) {
    console.error('[InterviewsService] Error reading interviews:', err);
    return INITIAL_INTERVIEWS_SEED;
  }
};

export const saveStoredInterviews = (interviews: CreativeInterview[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(interviews));
  } catch (err) {
    console.error('[InterviewsService] Error saving interviews:', err);
  }
};

export const getInterviewById = (id: string): CreativeInterview | undefined => {
  const all = getStoredInterviews();
  return all.find(item => item.id === id);
};

export const submitNewInterview = (data: {
  creatorName: string;
  creativeRole: string;
  creativeField: 'audio' | 'visual_3d' | 'game_design' | 'direction_artistique' | 'fashion' | 'other';
  country: string;
  city?: string;
  instagram: string;
  answers: InterviewAnswer[];
}): CreativeInterview => {
  const all = getStoredInterviews();

  // Clean instagram handle
  let cleanIg = data.instagram.trim();
  if (cleanIg && !cleanIg.startsWith('@')) {
    cleanIg = `@${cleanIg}`;
  }

  // Generate initials for avatarSeed
  const initials = data.creatorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0].toUpperCase())
    .join('') || 'CR';

  // Estimate read time
  const totalWords = data.answers.reduce((acc, curr) => acc + curr.answer.split(' ').length, 0);
  const readTime = Math.max(3, Math.ceil(totalWords / 150));

  // Find a standout quote from what they love or career start
  const loveAnswer = data.answers.find(a => a.questionId === 'what_they_love')?.answer || '';
  const firstSentence = loveAnswer.split(/[.!?]/).filter(s => s.trim().length > 20)[0];
  const featuredQuote = firstSentence
    ? `${firstSentence.trim()}.`
    : `Créer avec exigence et passion chaque jour est mon moteur principal.`;

  const newInterview: CreativeInterview = {
    id: `interview-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    creatorName: data.creatorName.trim(),
    creativeRole: data.creativeRole.trim(),
    creativeField: data.creativeField,
    country: data.country.trim() || 'Global',
    city: data.city?.trim() || '',
    avatarSeed: initials,
    instagram: cleanIg,
    createdAt: new Date().toISOString(),
    readTimeMinutes: readTime,
    featuredQuote,
    answers: data.answers,
    likesCount: 1,
    comments: [],
    verified: true
  };

  const updated = [newInterview, ...all];
  saveStoredInterviews(updated);
  return newInterview;
};

export const hasUserLikedInterview = (interviewId: string): boolean => {
  try {
    const raw = localStorage.getItem(LIKES_KEY);
    if (!raw) return false;
    const ids: string[] = JSON.parse(raw);
    return ids.includes(interviewId);
  } catch {
    return false;
  }
};

export const toggleLikeInterview = (interviewId: string): { likesCount: number; isLiked: boolean } => {
  const all = getStoredInterviews();
  const target = all.find(i => i.id === interviewId);
  if (!target) return { likesCount: 0, isLiked: false };

  let likedIds: string[] = [];
  try {
    const raw = localStorage.getItem(LIKES_KEY);
    if (raw) likedIds = JSON.parse(raw);
  } catch {}

  const alreadyLiked = likedIds.includes(interviewId);
  let isLiked = false;

  if (alreadyLiked) {
    likedIds = likedIds.filter(id => id !== interviewId);
    target.likesCount = Math.max(0, (target.likesCount || 1) - 1);
    isLiked = false;
  } else {
    likedIds.push(interviewId);
    target.likesCount = (target.likesCount || 0) + 1;
    isLiked = true;
  }

  try {
    localStorage.setItem(LIKES_KEY, JSON.stringify(likedIds));
  } catch {}

  saveStoredInterviews(all);
  return { likesCount: target.likesCount, isLiked };
};

export const addCommentToInterview = (
  interviewId: string,
  authorName: string,
  authorRole: string,
  text: string
): InterviewComment => {
  const all = getStoredInterviews();
  const target = all.find(i => i.id === interviewId);
  if (!target) throw new Error('Interview non trouvée');

  const newComment: InterviewComment = {
    id: `c-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    authorName: authorName.trim() || 'Créatif Anonyme',
    authorRole: authorRole.trim() || 'Créateur',
    text: text.trim(),
    createdAt: new Date().toISOString()
  };

  target.comments = [newComment, ...(target.comments || [])];
  saveStoredInterviews(all);
  return newComment;
};

/**
 * Generates an active question set for an interview.
 * For each question, picks a random variation from the variations array,
 * giving every creator a unique phrasing!
 */
export const generateQuestionSet = (lang: 'fr' | 'en' = 'fr'): Array<{
  def: QuestionDefinition;
  variationIndex: number;
  currentLabel: string;
}> => {
  return QUESTIONS_BANK.map(def => {
    const variations = lang === 'fr' ? def.variationsFr : def.variationsEn;
    const randomIndex = Math.floor(Math.random() * variations.length);
    return {
      def,
      variationIndex: randomIndex,
      currentLabel: variations[randomIndex]
    };
  });
};

/**
 * Returns the next variation for a question when the user clicks "Reformuler la question"
 */
export const cycleQuestionVariation = (
  def: QuestionDefinition,
  currentIndex: number,
  lang: 'fr' | 'en' = 'fr'
): { nextIndex: number; label: string } => {
  const variations = lang === 'fr' ? def.variationsFr : def.variationsEn;
  const nextIndex = (currentIndex + 1) % variations.length;
  return {
    nextIndex,
    label: variations[nextIndex]
  };
};
