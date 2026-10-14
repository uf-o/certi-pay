import {
  CreativeSkill,
  Company,
  GeneratedOpportunity,
  OpportunityClassification,
  OpportunityCreativeTask,
  SectorProduct
} from '../types.js';

export interface CraftOpportunityArchetype {
  titleTemplate: (skillName: string, companyName: string, sectorName: string) => string;
  tagline: (skillName: string, companyName: string, sectorName: string) => string;
  category: string;
  classification: OpportunityClassification;
  skillAngle: (skillName: string, problem: string, mission: string, companyName: string) => string;
  solvesProblem: (problem: string, companyName: string) => string;
  supportsMission: (mission: string, companyName: string) => string;
  features: (skillName: string, companyName: string, sectorName: string) => string[];
  tasks: (skillName: string, companyName: string, sectorName: string, problem: string) => OpportunityCreativeTask[];
  visualVibe: string;
  innovationScore: number;
  feasibilityScore: number;
  impactScore: number;
}

/**
 * Digital Tradecraft Opportunity Engine:
 * Generates 7 modular, highly specialized briefs tailored to the selected digital métier,
 * the company's industry sector, its bottleneck, and strategic mission.
 * Spans TECH PRODUCT, PHYSICAL PRODUCT (IoT, hardware, stations, connected devices),
 * and SPECIALIZED SERVICE classifications.
 */
export class CraftSectorOpportunityEngine {
  /**
   * Generates 7 distinct, highly tailored opportunities spanning all 3 product classifications,
   * each containing 3 to 4 independent, modular, trade-specific tasks.
   */
  public static generateTailoredOpportunities(
    company: Company,
    skill: CreativeSkill | { id: string; name: string; category_id?: string; description?: string; capabilities?: string[]; typical_deliverables?: string[] },
    problemText?: string,
    missionText?: string,
    targetProduct?: SectorProduct | null,
    techEnrichment?: string
  ): GeneratedOpportunity[] {
    const timestamp = new Date().toISOString();
    const problem = problemText || company?.problem_title || company?.problem_key_title || company?.problem_solved || 'Goulot opérationnel et défi de performance numérique';
    const mission = missionText || company?.mission_title || company?.mission_key_title || 'Expansion stratégique et leadership technologique de marché';
    const sectorName = company?.sector_name || 'Secteur Entreprise';
    const countryName = company?.country_name || 'Marché International';
    const skillName = skill?.name || 'Métier Créatif Digital';
    const catId = skill?.category_id || 'cat_dev_tech';

    const archetypes = this.getArchetypesForCategory(catId, skillName, sectorName);

    return archetypes.slice(0, 7).map((arch, idx) => {
      const oppId = `opp_${Date.now()}_${idx + 1}`;
      const name = arch.titleTemplate(skillName, company?.name || 'Entreprise Partenaire', sectorName);
      const tagline = arch.tagline(skillName, company?.name || 'Entreprise Partenaire', sectorName);
      const creativeAngle = arch.skillAngle(skillName, problem, mission, company?.name || 'Entreprise Partenaire');
      const solves = arch.solvesProblem(problem, company?.name || 'Entreprise Partenaire');
      const supports = arch.supportsMission(mission, company?.name || 'Entreprise Partenaire');
      const keyFeatures = arch.features(skillName, company?.name || 'Entreprise Partenaire', sectorName);
      const creativeTasks = arch.tasks(skillName, company?.name || 'Entreprise Partenaire', sectorName, problem);

      // Keep fallback utility concise and specific to each archetype's actual deliverable.
      const utilityMechanism = creativeTasks[0]?.deliverable || keyFeatures[0] || name;
      const clientUtility = `${name} aide ${company?.name || "l'entreprise"} à traiter "${problem}" grâce à ${utilityMechanism.toLowerCase()}, en contribuant à "${mission}".`;

      const opportunity: GeneratedOpportunity = {
        id: oppId,
        company_id: company?.id || 'comp_custom',
        sector_id: company?.sector_id || 'sec_general',
        problem_id: company?.problem_id || 'prob_default',
        mission_id: company?.mission_id || 'miss_default',
        creative_skill_id: skill?.id || 'custom',
        name,
        tagline,
        category: arch.category,
        product_classification: arch.classification,
        creative_skill_angle: creativeAngle,
        client_utility: clientUtility,
        how_it_solves_problem: solves,
        how_it_supports_mission: supports,
        key_features: keyFeatures,
        creative_tasks: creativeTasks,
        target_audience: `Utilisateurs finaux, partenaires d'affaires et équipes de ${company?.name || "l'entreprise"} (${countryName})`,
        visual_concept_description: `${arch.visualVibe} — Architecture digitale certifiée pour ${company?.name || "l'entreprise"} intégrant les contraintes du secteur ${sectorName}.`,
        innovation_score: arch.innovationScore,
        feasibility_score: arch.feasibilityScore,
        impact_potential: arch.impactScore,
        recommended_visual_vibe: arch.visualVibe,
        generation_context: {
          craft_applied: skillName,
          category_id: catId,
          sector: sectorName,
          country: countryName
        },
        created_at: timestamp
      };

      return opportunity;
    });
  }

  /**
   * Selects archetype sets precisely matching the digital tradecraft category and specific profiles.
   */
  private static getArchetypesForCategory(
    catId: string,
    skillName: string,
    sector: string
  ): CraftOpportunityArchetype[] {
    const sLower = skillName.toLowerCase();

    // SPECIAL PROFILE 1: Product Designer IoT (Design visuel + Codage firmware/fonctionnalités)
    if (sLower.includes('product designer iot')) {
      return this.getProductDesignerIoTArchetypes();
    }

    // SPECIAL PROFILE 2: Product Maker IoT (Matérialisation physique, boîtiers, assemblage, BOM)
    if (sLower.includes('product maker iot')) {
      return this.getProductMakerIoTArchetypes();
    }

    // CATEGORY 1: DÉVELOPPEMENT & TECH
    if (catId === 'cat_dev_tech' || sLower.includes('dév') || sLower.includes('dev') || sLower.includes('cloud') || sLower.includes('architect') || sLower.includes('qa') || sLower.includes('cto') || sLower.includes('dba') || sLower.includes('finops') || sLower.includes('green it')) {
      return this.getDevTechArchetypes(skillName);
    }

    // CATEGORY 2: DESIGN & EXPÉRIENCE UTILISATEUR (UX/UI)
    if (catId === 'cat_design_ux' || sLower.includes('design') || sLower.includes('ux') || sLower.includes('ui') || sLower.includes('motion') || sLower.includes('illustrat') || sLower.includes('brand')) {
      return this.getDesignUxArchetypes(skillName);
    }

    // CATEGORY 3: MARKETING DIGITAL & GROWTH
    if (catId === 'cat_marketing_growth' || sLower.includes('market') || sLower.includes('seo') || sLower.includes('sea') || sLower.includes('ads') || sLower.includes('growth') || sLower.includes('lead') || sLower.includes('crm') || sLower.includes('rédact') || sLower.includes('affiliat') || sLower.includes('cmo')) {
      return this.getMarketingGrowthArchetypes(skillName);
    }

    // CATEGORY 4: RÉSEAUX SOCIAUX & COMMUNAUTÉ
    if (catId === 'cat_social_community' || sLower.includes('social') || sLower.includes('communit') || sLower.includes('influence') || sLower.includes('advocate') || sLower.includes('listening') || sLower.includes('vidéaste')) {
      return this.getSocialCommunityArchetypes(skillName);
    }

    // CATEGORY 5: DATA & INTELLIGENCE ARTIFICIELLE (IA)
    if (catId === 'cat_data_ai' || sLower.includes('data') || sLower.includes('scient') || sLower.includes('learn') || sLower.includes('nlp') || sLower.includes('ia') || sLower.includes('prompt') || sLower.includes('analyst') || sLower.includes('cdo')) {
      return this.getDataAiArchetypes(skillName);
    }

    // CATEGORY 6: GESTION DE PROJET & PRODUIT (PRODUCT MANAGEMENT)
    if (catId === 'cat_product_project' || sLower.includes('product manager') || sLower.includes('product owner') || sLower.includes('scrum') || sLower.includes('agile') || sLower.includes('prodops') || sLower.includes('projet') || sLower.includes('rte')) {
      return this.getProductProjectArchetypes(skillName);
    }

    // CATEGORY 7: CYBERSÉCURITÉ & RÉSEAUX
    if (catId === 'cat_cyber_security' || sLower.includes('sécurit') || sLower.includes('pentest') || sLower.includes('soc') || sLower.includes('crypto') || sLower.includes('rssi') || sLower.includes('ciso') || sLower.includes('réseau') || sLower.includes('dpo') || sLower.includes('forensic')) {
      return this.getCyberSecurityArchetypes(skillName);
    }

    // CATEGORY 8: STRATÉGIE, BUSINESS & DIRECTION
    if (catId === 'cat_strategy_business' || sLower.includes('bizdev') || sLower.includes('account') || sLower.includes('customer success') || sLower.includes('sales ops') || sLower.includes('transfo') || sLower.includes('ecommerce') || sLower.includes('coo')) {
      return this.getStrategyBusinessArchetypes(skillName);
    }

    // CATEGORY 9: AUTRES MÉTIERS TRANSVERSES (HR, LEGAL, WELLBEING)
    return this.getTransverseArchetypes(skillName);
  }

  // =========================================================================
  // ARCHETYPES: PRODUCT DESIGNER IOT
  // =========================================================================
  private static getProductDesignerIoTArchetypes(): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Terminal Connecté Autonome & Firmware Intégré de ${c}`,
        tagline: (s, c, sec) => `Design visuel ergonomique et programmation firmware sur-mesure par ${s} pour fluidifier les opérations terrain de ${c}`,
        category: 'Dispositif Connecté IoT & Firmware',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p, m, c) => `Combine la modélisation esthétique du boîtier matériel et l'écriture directe du code firmware (C++/MicroPython) pour éradiquer le point de friction "${p}".`,
        solvesProblem: (p, c) => `Régule en temps réel le goulot "${p}" grâce à un terminal physique autonome équipé de retours visuels LED et de capteurs programmés.`,
        supportsMission: (m, c) => `Accélère "${m}" en dotant ${c} d'un équipement matériel certifié déployable sur le terrain.`,
        features: (s, c, sec) => [
          `Boîtier ergonomique haute durabilité avec rétro-éclairage informatif d'état`,
          `Firmware embarqué C++/RTOS optimisé basse consommation (BLE/Wi-Fi/NFC)`,
          `Interface Homme-Machine tactile intuitive avec rétroaction haptique`,
          `Synchronisation des données chiffrées vers le cloud en sous-seconde`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Design Visuel CAO & Ergonomie du Boîtier Matériel (${c})`,
            deliverable: `Maquettes 3D CAO complètes (STEP, STL) & intégration des composants`,
            format: `Fichiers CAO SolidWorks/Fusion 360 & Rendu Photoréaliste`,
            estimated_hours: 28,
            trade_rationale: `Définition des volumes, de la dissipation thermique et de la prise en main utilisateur.`
          },
          {
            task_name: `Codage du Firmware Embarqué & Gestion des Capteurs/IHM`,
            deliverable: `Code source C++/Embedded C documenté pour microcontrôleur ESP32/ARM`,
            format: `Dépôt Git avec tests unitaires et binaire compilé (.bin)`,
            estimated_hours: 32,
            trade_rationale: `Programmation directe de la logique métier, des interruptions et des protocoles de communication.`
          },
          {
            task_name: `Prototypage Hybride & Banc de Test Fonctionnel Temps Réel`,
            deliverable: `Prototype interactif validé associant coque physique et firmware actif`,
            format: `Rapport de test matériel-logiciel & banc de validation`,
            estimated_hours: 22,
            trade_rationale: `Validation en conditions réelles de la réactivité entre l'action physique et la réponse du code.`
          }
        ],
        visualVibe: 'Aluminium anodisé mat, voyants micro-perforés bleus, lignes pures ergonomiques',
        innovationScore: 96,
        feasibilityScore: 91,
        impactScore: 98
      },
      {
        titleTemplate: (s, c) => `Suite de Télémétrie Embarquée & Interface de Contrôle pour ${c}`,
        tagline: (s, c, sec) => `Architecture logicielle locale et design de l'afficheur interactif pour surveiller les flux de ${c}`,
        category: 'Logiciel Embarqué & Interface IHM',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Développe la couche logicielle d'acquisition et l'IHM graphique embarquée pour surmonter "${p}".`,
        solvesProblem: (p, c) => `Offre une visibilité instantanée et supprime les temps de latence de "${p}".`,
        supportsMission: (m, c) => `Garantit la haute fiabilité requise pour accomplir "${m}".`,
        features: (s, c) => [
          `Interface utilisateur embarquée sur écran tactile AMOLED`,
          `Moteur de télémétrie local avec mise en cache hors-ligne`,
          `Mises à jour sécurisées du code par OTA (Over-The-Air)`,
          `Gestion intelligente de l'énergie pour fonctionnement sur batterie`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception Graphique de l'IHM Écran & Retours Visuels`,
            deliverable: `Kit UI tactile adapté aux contraintes de résolution écran embarqué`,
            format: `Figma & Assets graphiques matriciels C-arrays`,
            estimated_hours: 20,
            trade_rationale: `Optimisation des contrastes et de la lisibilité rapide en environnement opérationnel.`
          },
          {
            task_name: `Développement du Moteur Graphique Embarqué (LVGL / Qt Embedded)`,
            deliverable: `Code d'affichage interactif fluide à 60 FPS sur microcontrôleur`,
            format: `Code source C++ avec gestion d'événements tactiles`,
            estimated_hours: 26,
            trade_rationale: `Intégration optimisée minimisant l'usage de la mémoire RAM du microcontrôleur.`
          },
          {
            task_name: `Implémentation du Protocole de Synchronisation Sécurisé OTA`,
            deliverable: `Module de déploiement à distance crypté et vérification de signature SHA-256`,
            format: `Scripts de build & pipeline de signature de binaire`,
            estimated_hours: 18,
            trade_rationale: `Garantit la mise à niveau continue du produit sans intervention physique sur site.`
          }
        ],
        visualVibe: 'Contraste sombre haute lisibilité, typographie monospacée lumineuse',
        innovationScore: 94,
        feasibilityScore: 93,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Audit d'Hybridation Design-Technique & Cadrage IoT de ${c}`,
        tagline: (s, c, sec) => `Accompagnement expert par ${s} pour fusionner exigences esthétiques et contraintes électroniques de ${c}`,
        category: 'Conseil & Ingénierie Produit Hybride',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Apporte une vision unifiée entre design industriel et développement logiciel pour débloquer "${p}".`,
        solvesProblem: (p, c) => `Évite les réingénieries coûteuses et les retards en alignant design physique et logique de code.`,
        supportsMission: (m, c) => `Sécurise le déploiement opérationnel de "${m}".`,
        features: (s, c) => [
          `Spécification globale des contraintes mécaniques, thermiques et logicielles`,
          `Sélection conjointe des composants électroniques et des matériaux de coque`,
          `Cartographie du parcours utilisateur physique et digital unifié`,
          `Dossier d'industrialisation prêt pour la fabrication en série`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Cadrage des Exigences Hybrides Matériel / Logiciel (${c})`,
            deliverable: `Cahier des charges fonctionnel et architectural IoT`,
            format: `Dossier de spécifications techniques & ergonomiques PDF`,
            estimated_hours: 16,
            trade_rationale: `Définition des compromis de taille, de puissance de calcul et d'autonomie énergétique.`
          },
          {
            task_name: `Prototypage Rapide d'Interaction Physique-Numérique`,
            deliverable: `Démonstrateur d'usage validant la cinématique et les temps de réponse`,
            format: `Vidéo de banc d'essai & rapport de tests d'utilisabilité`,
            estimated_hours: 24,
            trade_rationale: `Vérification du confort d'usage et de la réactivité du code avant engagement de fabrication.`
          },
          {
            task_name: `Synthèse de Faisabilité & Recommandations d'Échelle`,
            deliverable: `Guide de déploiement et matrice de conformité technique`,
            format: `Rapport stratégique & nomenclature préliminaire`,
            estimated_hours: 14,
            trade_rationale: `Transmission des directives aux partenaires de production et développeurs cloud.`
          }
        ],
        visualVibe: 'Schémas d’éclatés techniques précis, bleu cobalt et titane',
        innovationScore: 90,
        feasibilityScore: 95,
        impactScore: 92
      },
      {
        titleTemplate: (s, c) => `Borne Intelligente & Réseau de Capteurs Connectés pour ${c}`,
        tagline: (s, c, sec) => `Conception du boîtier et programmation de la télémétrie mesh par ${s} pour le secteur ${sec}`,
        category: 'Réseau IoT & Objets Communicants',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Déploie des nœuds communicants physiques autonomes pour traiter en continu "${p}".`,
        solvesProblem: (p, c) => `Automatise la collecte sur site pour résoudre le blocage "${p}".`,
        supportsMission: (m, c) => `Fournit l'infrastructure matérielle indispensable à "${m}".`,
        features: (s, c) => [
          `Coque protectrice IP67 résistante aux chocs et intempéries`,
          `Réseau maillé local LoRaWAN / Thread sans fil à longue portée`,
          `Traitement Edge computing local avant remontée cloud`,
          `Fixation magnétique et antivol modulaire`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Modélisation du Boîtier Étanche & Choix des Matériaux`,
            deliverable: `Plans CAO cotés aux tolérances d'étanchéité et dissipation`,
            format: `Fichiers STEP & plans de fabrication`,
            estimated_hours: 24,
            trade_rationale: `Protection contre l'environnement hostile tout en maintenant une esthétique valorisante.`
          },
          {
            task_name: `Développement de la Pile de Communication Mesh Économe`,
            deliverable: `Code source de routage radio et transmission de paquets optimisés`,
            format: `Firmware C/C++ prêt pour programmation en masse`,
            estimated_hours: 30,
            trade_rationale: `Minimisation de la consommation pour garantir plusieurs années d'autonomie.`
          },
          {
            task_name: `Validation de Portée Radio & Tests de Robuste`,
            deliverable: `Rapport de mesure de couverture et tenue aux interférences`,
            format: `Rapport de métrologie et couverture radio`,
            estimated_hours: 18,
            trade_rationale: `Assurance de la continuité de transmission dans des zones denses ou métalliques.`
          }
        ],
        visualVibe: 'Matériaux composites texturés, lignes industrielles contemporaines',
        innovationScore: 95,
        feasibilityScore: 90,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Robot Mobile d'Assistance & Algorithmes de Déplacement pour ${c}`,
        tagline: (s, c, sec) => `Design de châssis interactif et programmation des comportements autonomes par ${s}`,
        category: 'Robotique Connectée & Comportements',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Conçoit l'aspect physique bienveillant du robot et code ses réactions face au goulot "${p}".`,
        solvesProblem: (p, c) => `Assiste les opérateurs humains et élimine la pénibilité liée à "${p}".`,
        supportsMission: (m, c) => `Propulse ${c} au rang de pionnier technologique pour "${m}".`,
        features: (s, c) => [
          `Carénage aérodynamique et visuel expressif adapté aux usagers`,
          `Logique d'évitement d'obstacles et localisation cartographique locale`,
          `Signaux lumineux directionnels et retours sonores harmonieux`,
          `Base motorisée modulaire et sécurisée avec arrêt d'urgence matériel`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Stylisme & Conception Morphologique du Robot (${c})`,
            deliverable: `Modélisation surfacique 3D du carénage et études d'ergonomie visuelle`,
            format: `Modèles 3D surfaciques et rendus d'ambiance`,
            estimated_hours: 34,
            trade_rationale: `Création d'une silhouette rassurante et facilement identifiable dans l'espace de travail.`
          },
          {
            task_name: `Codage des Modules Comportementaux & Navigation Embarquée`,
            deliverable: `Code ROS2/C++ d'interfaçage capteurs (LiDAR, ultrasons) et contrôle moteur`,
            format: `Packages ROS2 documentés et configurés`,
            estimated_hours: 36,
            trade_rationale: `Programmation des lois de commande et des réactions sécuritaires en temps réel.`
          },
          {
            task_name: `Intégration IHM Visuelle Interactive & Tests In Situ`,
            deliverable: `Système d'expression visuelle dynamique et validation des trajectoires`,
            format: `Vidéo de démonstration en conditions réelles`,
            estimated_hours: 22,
            trade_rationale: `Assurance d'une cohabitation fluide et intuitive avec les équipes sur site.`
          }
        ],
        visualVibe: 'Blanc céramique, finitions mates douces, anneaux lumineux pulsés',
        innovationScore: 98,
        feasibilityScore: 88,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Console Mobile de Supervision & Pilotage IoT pour ${c}`,
        tagline: (s, c, sec) => `Application de commande locale et interface tactile développée par ${s}`,
        category: 'Application de Pilotage Dédiée',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Crée l'interface logicielle directe reliant l'humain aux machines connectées pour vaincre "${p}".`,
        solvesProblem: (p, c) => `Fournit le contrôle tactile immédiat évitant les erreurs de manipulation sur "${p}".`,
        supportsMission: (m, c) => `Fluidifie le pilotage opérationnel pour réussir "${m}".`,
        features: (s, c) => [
          `Interface tactile réactive avec retour visuel immédiat d'exécution`,
          `Connexion locale sans dépendance à Internet (Bluetooth Mesh / Wi-Fi Direct)`,
          `Visualisation des jauges et diagnostics en temps réel`,
          `Mode de maintenance et calibrage direct du matériel`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Design UX/UI de l'Interface de Pilotage Industriel`,
            deliverable: `Design système d'écrans tactiles à haut contraste et boutons larges`,
            format: `Figma & Bibliothèque de composants graphiques`,
            estimated_hours: 22,
            trade_rationale: `Prévention des fautes de saisie même avec des gants de protection.`
          },
          {
            task_name: `Développement du Client de Contrôle Temps Réel (Flutter / Web Bluetooth)`,
            deliverable: `Application responsive multi-OS avec gestionnaire de protocole binaire`,
            format: `Code source de l'application & documentation d'intégration`,
            estimated_hours: 28,
            trade_rationale: `Communication directe basse latence avec les périphériques physiques.`
          },
          {
            task_name: `Tests d'Ergonomie Opérationnelle & Recette Terrain`,
            deliverable: `Rapport de temps de réaction opérateur et validation de stabilité`,
            format: `Rapport de tests utilisateurs & métriques de vitesse`,
            estimated_hours: 16,
            trade_rationale: `Certification que chaque commande est reçue et confirmée en moins de 100 ms.`
          }
        ],
        visualVibe: 'Tableau de bord haute précision, indicateurs vectoriels nets',
        innovationScore: 91,
        feasibilityScore: 96,
        impactScore: 93
      },
      {
        titleTemplate: (s, c) => `Programme d'Éco-Conception & Durabilité Matérielle IoT de ${c}`,
        tagline: (s, c, sec) => `Optimisation de la réparabilité, des matériaux recyclables et de la frugalité du code par ${s}`,
        category: 'Éco-Conception Matérielle & Sobriété du Code',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Repense l'ensemble du cycle de vie du produit connecté pour résoudre "${p}" de façon pérenne.`,
        solvesProblem: (p, c) => `Supprime les pannes prématurées et les coûts de remplacement liés à "${p}".`,
        supportsMission: (m, c) => `Positionne ${c} en leader de la technologie responsable pour "${m}".`,
        features: (s, c) => [
          `Architecture mécanique démontable sans collage ni outils propriétaires`,
          `Firmware économe réduisant les cycles de réveil pour tripler la durée de vie`,
          `Utilisation de polymères biosourcés et de circuits à composants standardisés`,
          `Conformité aux directives européennes sur l'indice de réparabilité`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit de Réparabilité & Éco-Conception Mécanique`,
            deliverable: `Score de démontabilité et recommandations d'assemblage sans colle`,
            format: `Dossier technique d'éco-conception PDF`,
            estimated_hours: 18,
            trade_rationale: `Facilité de réparation et réduction des rebuts électroniques.`
          },
          {
            task_name: `Optimisation Frugale du Code Firmware & Cycles Sommeil`,
            deliverable: `Version allégée du firmware réduisant la consommation de 45%`,
            format: `Code source optimisé & profilage d'oscilloscope`,
            estimated_hours: 24,
            trade_rationale: `Prolongation drastique de la longévité des cellules de batterie.`
          },
          {
            task_name: `Dossier de Certification Environnementale & Normes RSE`,
            deliverable: `Rapport d'empreinte cycle de vie (ACV) du produit connecté`,
            format: `Dossier d'attestation RSE et documentation technique`,
            estimated_hours: 14,
            trade_rationale: `Valorisation réglementaire et commerciale de la démarche durable.`
          }
        ],
        visualVibe: 'Matériaux recyclés élégants, finitions brutes douces, design dépouillé',
        innovationScore: 93,
        feasibilityScore: 94,
        impactScore: 95
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: PRODUCT MAKER IOT
  // =========================================================================
  private static getProductMakerIoTArchetypes(): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Fabrication du Prototype Fonctionnel Matériel & Assemblage pour ${c}`,
        tagline: (s, c, sec) => `Matérialisation physique, usinage de boîtier et intégration électronique par ${s} pour valider le concept de ${c}`,
        category: 'Prototypage Matériel & Usinage',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Donne corps dans la matière physique à la conception IoT pour lever les verrous opérationnels de "${p}".`,
        solvesProblem: (p, c) => `Fournit un objet réel testable immédiatement pour éradiquer "${p}".`,
        supportsMission: (m, c) => `Permet le déploiement de démonstrateurs tangibles soutenant "${m}".`,
        features: (s, c) => [
          `Impression 3D résine/SLA haute précision ou usinage CNC`,
          `Assemblage soigné des cartes électroniques et soudure CMS professionnelle`,
          `Intégration précise de la connectique, batterie et boutons physiques`,
          `Contrôle dimensionnel rigoureux au micromètre`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Fabrication des Coques & Pièces Mécaniques par Impression 3D/CNC`,
            deliverable: `Ensemble des pièces physiques assemblables avec finitions post-traitement`,
            format: `Pièces matérielles livrées & fiches de contrôle dimensionnel`,
            estimated_hours: 24,
            trade_rationale: `Matérialisation rigoureuse respectant les tolérances du bureau d'études.`
          },
          {
            task_name: `Implantation Électronique, Câblage & Intégration Interne`,
            deliverable: `Carte électronique câblée, soudée et testée électriquement dans son logement`,
            format: `Banc d'assemblage & tests de continuité validés`,
            estimated_hours: 26,
            trade_rationale: `Garantie d'absence de court-circuit et de tenue aux vibrations.`
          },
          {
            task_name: `Flashing du Firmware Initial & Essais de Fonctionnement`,
            deliverable: `Prototype physique allumé et fonctionnel exécutant les séquences de test`,
            format: `Fiche d'essai matériel et vidéo de bon fonctionnement`,
            estimated_hours: 16,
            trade_rationale: `Vérification du parfait mariage entre le matériel physique et le code embarqué.`
          }
        ],
        visualVibe: 'Établi de haute précision, composants électroniques impeccables, finitions mates',
        innovationScore: 92,
        feasibilityScore: 97,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Dossier d'Industrialisation Petite Série & Nomenclature (BOM) pour ${c}`,
        tagline: (s, c, sec) => `Optimisation pour la fabrication (DFM) et sélection des fournisseurs de composants par ${s}`,
        category: 'Pré-Industrialisation & Sourcing Matériel',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Structure la faisabilité industrielle pour passer du prototype unitaire à la série répondant à "${p}".`,
        solvesProblem: (p, c) => `Supprime les surcoûts et ruptures d'approvisionnement bloquant "${p}".`,
        supportsMission: (m, c) => `Rend possible l'expansion industrielle voulue par "${m}".`,
        features: (s, c) => [
          `Nomenclature détaillée des composants (BOM) avec équivalences de stock`,
          `Fichiers de fabrication normalisés (Gerber, STEP de production, plans de perçage)`,
          `Plan de réduction des coûts unitaires (Cost-down analysis)`,
          `Sélection et qualification d'ateliers de fabrication partenaires`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Établissement de la Nomenclature Multi-Fournisseurs (BOM)`,
            deliverable: `Tableau complet des composants sourcés avec prix par palier et délais`,
            format: `Tableau de nomenclature Excel/Airtable avec liens distributeurs`,
            estimated_hours: 18,
            trade_rationale: `Sécurisation de la chaîne d'approvisionnement contre les pénuries.`
          },
          {
            task_name: `Revue DFM (Design For Manufacturing) des Pièces Plastiques & Métal`,
            deliverable: `Rapport d'ajustement des dépouilles, épaisseurs de parois et tolérances moules`,
            format: `Rapport d'optimisation DFM avec captures 3D annotées`,
            estimated_hours: 22,
            trade_rationale: `Élimination des défauts de démoulage et réduction du coût des outillages.`
          },
          {
            task_name: `Cahier des Charges pour les Ateliers de Fabrication`,
            deliverable: `Dossier de consultation fabricant complet et normes de contrôle qualité`,
            format: `Dossier de spécifications de sous-traitance PDF`,
            estimated_hours: 14,
            trade_rationale: `Contrôle strict des exigences de qualité auprès des usineurs.`
          }
        ],
        visualVibe: 'Nomenclatures précises, plans vectoriels éclatés, rigueur industrielle',
        innovationScore: 90,
        feasibilityScore: 98,
        impactScore: 93
      },
      {
        titleTemplate: (s, c) => `Banc de Test Physique Automatisé & Endurance Matérielle pour ${c}`,
        tagline: (s, c, sec) => `Création d'un banc d'essais mécaniques et électriques par ${s} pour garantir la robustesse face à ${sec}`,
        category: 'Banc de Test & Validation Qualité',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Met au point un dispositif de qualification pour éprouver les objets connectés face à "${p}".`,
        solvesProblem: (p, c) => `Garantit zéro défaut sur le terrain pour éliminer le point de rupture "${p}".`,
        supportsMission: (m, c) => `Instaure la fiabilité indispensable au succès de "${m}".`,
        features: (s, c) => [
          `Banc de test mécanique automatisé (pressions répétées, connectique)`,
          `Acquisition continue des tensions, courants et températures`,
          `Rapport d'endurance généré automatiquement avec détection de dérive`,
          `Chambre d'essais thermiques et simulations de contraintes réelles`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception & Montage du Banc de Test Matériel (${c})`,
            deliverable: `Banc physique instrumenté équipé de capteurs et actionneurs de test`,
            format: `Dispositif de test opérationnel & schémas de câblage`,
            estimated_hours: 28,
            trade_rationale: `Automatisation des cycles d'effort pour simuler des mois d'usage en quelques jours.`
          },
          {
            task_name: `Programmation du Script d'Acquisition & Détection d'Anomalies`,
            deliverable: `Programme Python/LabVIEW de pilotage des cycles et archivage des mesures`,
            format: `Code source de test & base de logs de mesures`,
            estimated_hours: 22,
            trade_rationale: `Enregistrement continu des paramètres électriques pour déceler toute fatigue.`
          },
          {
            task_name: `Campagne d'Essais d'Endurance & Rapport de Certification`,
            deliverable: `Rapport officiel de qualification d'endurance avec courbes de contraintes`,
            format: `Dossier de certification de test endurance PDF`,
            estimated_hours: 16,
            trade_rationale: `Preuve tangible de robustesse préalable à la mise sur le marché.`
          }
        ],
        visualVibe: 'Instruments de métrologie, graphiques d’efforts, banc en profilé d’aluminium',
        innovationScore: 91,
        feasibilityScore: 95,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Lot de Présérie Pilote & Gabarits d'Assemblage Manuel pour ${c}`,
        tagline: (s, c, sec) => `Production d'une première série de 20 unités complètes par ${s} pour déployer sur le terrain chez ${c}`,
        category: 'Présérie Pilote & Gabarits',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Fournit une flotte physique complète pour tester en conditions réelles la résolution de "${p}".`,
        solvesProblem: (p, c) => `Permet d'éprouver la solution face aux utilisateurs réels pour vaincre "${p}".`,
        supportsMission: (m, c) => `Fournit les équipements physiques nécessaires au lancement de "${m}".`,
        features: (s, c) => [
          `Série pilote de 10 à 30 unités identiques entièrement testées`,
          `Gabarits d'assemblage conçus pour accélérer le montage manuel`,
          `Packaging de protection adapté au transport sur site`,
          `Contrôle unitaire de bon fonctionnement avec rapport de conformité`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Fabrication des Gabarits de Montage & Outillage d'Atelier`,
            deliverable: `Outils et guides imprimés en 3D facilitant l'insertion des composants`,
            format: `Outillages d'assemblage fonctionnels`,
            estimated_hours: 18,
            trade_rationale: `Garantie d'une répétabilité absolue lors du montage de chaque unité.`
          },
          {
            task_name: `Assemblage & Câblage de la Présérie Complète (${c})`,
            deliverable: `Flotte de dispositifs IoT assemblés, fermés et prêts pour déploiement`,
            format: `Unités matérielles emballées & étiquetées avec numéros de série`,
            estimated_hours: 32,
            trade_rationale: `Production manuelle soignée respectant les normes de sécurité électrique.`
          },
          {
            task_name: `Contrôle Qualité de Fin de Ligne & Mise en Boîte`,
            deliverable: `Fiches de recette unitaire signées pour chaque unité livrée`,
            format: `Certificats de conformité de série`,
            estimated_hours: 14,
            trade_rationale: `Garantie que 100% des produits livrés sont exempts de défaut.`
          }
        ],
        visualVibe: 'Alignement ordonné d’unités identiques, finitions professionnelles soignées',
        innovationScore: 90,
        feasibilityScore: 98,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Amélioration Ergonomique Post-Terrain & Ajustement Mécanique pour ${c}`,
        tagline: (s, c, sec) => `Ajustements physiques des moules et fixations par ${s} suite aux premiers retours utilisateurs chez ${c}`,
        category: 'Optimisation Mécanique Itérative',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Perfectionne la maniabilité de l'objet pour clore définitivement le problème "${p}".`,
        solvesProblem: (p, c) => `Supprime les frictions physiques résiduelles rencontrées lors de l'usage de "${p}".`,
        supportsMission: (m, c) => `Offre une expérience produit sans compromis propulsant "${m}".`,
        features: (s, c) => [
          `Correction rapide des points de fragilité mécanique constatés`,
          `Ajustement des textures de surface pour une meilleure prise en main`,
          `Optimisation de l'accès aux connecteurs de recharge`,
          `Itération en boucle courte en moins de 72 heures`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Analyse des Traces d'Usure & Retours Utilisateurs Terrain`,
            deliverable: `Diagnostic d'usure mécanique et identification des points d'amélioration`,
            format: `Rapport de diagnostic matériel illustré`,
            estimated_hours: 14,
            trade_rationale: `Observation des micro-déformations après usage intensif.`
          },
          {
            task_name: `Modification des Fichiers de Fabrication & Renforcement des Zones Clés`,
            deliverable: `Versions corrigées des pièces intégrant nervures et congés de raccordement`,
            format: `Fichiers CAO mis à jour v2.0`,
            estimated_hours: 18,
            trade_rationale: `Augmentation de la résistance mécanique sans alourdir l'objet.`
          },
          {
            task_name: `Fabrication & Validation des Pièces Renforcées`,
            deliverable: `Échantillons modifiés validés par de nouveaux essais de traction/chute`,
            format: `Pièces de remplacement prêtes pour intégration`,
            estimated_hours: 16,
            trade_rationale: `Vérification concrète de l'élimination des fragilités antérieures.`
          }
        ],
        visualVibe: 'Comparatif avant/après technique, ajustements millimétriques précis',
        innovationScore: 89,
        feasibilityScore: 97,
        impactScore: 91
      },
      {
        titleTemplate: (s, c) => `Kit d'Accessoires & Supports Modulaires Dédiés pour ${c}`,
        tagline: (s, c, sec) => `Création de fixations murales, véhicules et supports de charge par ${s} adaptés au secteur ${sec}`,
        category: 'Accessoires & Intégration Matérielle',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Conçoit l'écosystème d'accessoires physiques indispensables à l'installation face à "${p}".`,
        solvesProblem: (p, c) => `Permet une installation universelle sans dégrader les infrastructures existantes sur "${p}".`,
        supportsMission: (m, c) => `Démultiplie les cas d'usage terrain pour "${m}".`,
        features: (s, c) => [
          `Système d'encliquetage rapide (Quick-release) sécurisé`,
          `Supports orientables multi-angles résistants aux chocs`,
          `Dock de recharge intelligent avec guidage magnétique`,
          `Matériaux traités anti-UV et anti-corrosion`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception des Mécanismes d'Encliquetage & Verrouillage`,
            deliverable: `Plans 3D des systèmes de fixation avec simulation d'efforts`,
            format: `Modèles 3D CAO & animation de mécanisme`,
            estimated_hours: 20,
            trade_rationale: `Création d'un geste d'accroche fluide d'une seule main.`
          },
          {
            task_name: `Usinage & Prototypage des Docks de Recharge Rapide`,
            deliverable: `Station d'accueil physique avec intégration des plots de charge Pogo-pins`,
            format: `Prototypes fonctionnels assemblés`,
            estimated_hours: 24,
            trade_rationale: `Assurance d'un contact électrique parfait à chaque dépose.`
          },
          {
            task_name: `Essais de Tenue aux Vibrations et Chocs des Supports`,
            deliverable: `Rapport de résistance dynamique conforme aux normes transport`,
            format: `Attestation de tenue aux vibrations`,
            estimated_hours: 14,
            trade_rationale: `Validation pour montage dans des véhicules ou environnements industriels agités.`
          }
        ],
        visualVibe: 'Mécanismes précis en polymère technique noir mat et inserts laiton',
        innovationScore: 91,
        feasibilityScore: 96,
        impactScore: 92
      },
      {
        titleTemplate: (s, c) => `Documentation Technique d'Atelier & Guide de Maintenance de ${c}`,
        tagline: (s, c, sec) => `Rédaction des manuels d'assemblage, schémas de démontage et pièces de rechange par ${s}`,
        category: 'Manuel d’Atelier & Maintenance Matérielle',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Formalise les procédures de montage pour assurer l'autonomie des équipes face à "${p}".`,
        solvesProblem: (p, c) => `Évite les immobilisations d'appareils et garantit une maintenance éclair sur "${p}".`,
        supportsMission: (m, c) => `Pérennise la fiabilité opérationnelle pour soutenir "${m}".`,
        features: (s, c) => [
          `Notice d'assemblage étape par étape avec schémas 3D éclatés clairs`,
          `Guide de diagnostic rapide et résolution des pannes courantes`,
          `Répertoire des couples de serrage et références de consommables`,
          `Format numérique interactif consultable sur tablette d'atelier`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Élaboration des Vues Éclatées & Nomenclatures Visuelles`,
            deliverable: `Illustrations techniques 3D vectorielles de chaque sous-ensemble`,
            format: `Fichiers vectoriels & schémas techniques haute résolution`,
            estimated_hours: 18,
            trade_rationale: `Compréhension visuelle immédiate sans texte ambigu.`
          },
          {
            task_name: `Rédaction des Procédures Opératoires Standardisées (SOP)`,
            deliverable: `Manuel complet d'atelier décrivant les 10 étapes d'assemblage et contrôle`,
            format: `Manuel de maintenance d'atelier PDF & version web`,
            estimated_hours: 16,
            trade_rationale: `Standardisation de la qualité pour tout nouvel opérateur.`
          },
          {
            task_name: `Kit de Dépannage & Liste des Pièces d'Usure Fréquente`,
            deliverable: `Catalogue des pièces détachées et kit d'intervention d'urgence`,
            format: `Fiche d'intervention rapide plastifiée & base de données`,
            estimated_hours: 12,
            trade_rationale: `Réduction du temps moyen de réparation (MTTR) à moins de 15 minutes.`
          }
        ],
        visualVibe: 'Documentation d’ingénierie soignée, schémas isométriques monochromes précis',
        innovationScore: 88,
        feasibilityScore: 99,
        impactScore: 90
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: DÉVELOPPEMENT & TECH
  // =========================================================================
  private static getDevTechArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Plateforme Logicielle Métier & Micro-Services de ${c}`,
        tagline: (s, c, sec) => `Développement d'une architecture technique robuste et hautement disponible par ${s} pour le secteur ${sec}`,
        category: 'Architecture Logicielle & API Haute Performance',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Applique l'expertise de ${s} pour coder et déployer une solution logicielle sur-mesure résolvant "${p}".`,
        solvesProblem: (p, c) => `Supprime les lenteurs, pannes et failles associées à "${p}" grâce à un code moderne et scalable.`,
        supportsMission: (m, c) => `Fournit l'infrastructure technologique indispensable pour atteindre "${m}".`,
        features: (s, c) => [
          `Architecture modulaire découpée en services résilients`,
          `API REST / GraphQL haut débit avec temps de réponse sub-seconde`,
          `Base de données optimisée et mise en cache intelligente`,
          `Interface web et mobile fluide répondant aux plus hauts standards d'accessibilité`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception Technique & Modélisation de l'Architecture (${s})`,
            deliverable: `Dossier d'Architecture Technique (DAT) et schémas d'intégration`,
            format: `Spécifications techniques Markdown / PDF & Schémas C4`,
            estimated_hours: 24,
            trade_rationale: `Définition des fondations techniques pour garantir scalabilité et sécurité.`
          },
          {
            task_name: `Développement du Cœur Applicatif & Logique Métier (${s})`,
            deliverable: `Code source propre, testé unitairement et documenté`,
            format: `Dépôt Git avec couverture de tests > 85%`,
            estimated_hours: 36,
            trade_rationale: `Codage rigoureux des algorithmes et processus clés répondant aux besoins de ${c}.`
          },
          {
            task_name: `Intégration d'API & Optimisation des Performances`,
            deliverable: `Endpoints testés en charge et connecteurs de données opérationnels`,
            format: `Documentation Swagger / OpenAPI & Rapports k6`,
            estimated_hours: 20,
            trade_rationale: `Garantie de fluidité sous forte affluence et interopérabilité avec les systèmes tiers.`
          }
        ],
        visualVibe: 'Code TypeScript épuré, schémas d’architecture néo-modernes, terminal sombre',
        innovationScore: 94,
        feasibilityScore: 95,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Dispositif Matériel & Terminal d'Intégration Embarquée de ${c}`,
        tagline: (s, c, sec) => `Intégration conjointe du matériel et du code par ${s} pour équiper les équipes terrain de ${c}`,
        category: 'Système Matériel Connecté & Firmware',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Déploie des équipements matériels programmés pour collecter et traiter les données sur le terrain face à "${p}".`,
        solvesProblem: (p, c) => `Relie le monde physique et le système digital pour éradiquer les saisies manuelles de "${p}".`,
        supportsMission: (m, c) => `Démultiplie la présence physique et l'efficacité opérationnelle de "${m}".`,
        features: (s, c) => [
          `Boîtier physique robuste avec capteurs et puces de traitement intégrées`,
          `Firmware embarqué résilient avec mise à jour à distance sécurisée`,
          `Communication sans fil cryptée avec les serveurs centraux`,
          `Faible consommation énergétique permettant une autonomie prolongée`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Sélection & Assemblage des Composants Matériels (${s})`,
            deliverable: `Prototype physique instrumenté et schémas d'interconnexion`,
            format: `Prototype physique opérationnel & schémas électroniques`,
            estimated_hours: 22,
            trade_rationale: `Choix des processeurs et capteurs les plus efficients pour le secteur ${sec}.`
          },
          {
            task_name: `Développement du Code Bas Niveau & Pilotes de Périphériques`,
            deliverable: `Firmware compilé avec gestion des interruptions et connectivité`,
            format: `Code source C/Rust & binaire flashable`,
            estimated_hours: 30,
            trade_rationale: `Garantie d'une réactivité matérielle déterministe en temps réel.`
          },
          {
            task_name: `Tests de Résistance Environnementale & Validation Terrain`,
            deliverable: `Rapport de qualification thermique et endurance mécanique`,
            format: `Rapport de test matériel certifié`,
            estimated_hours: 16,
            trade_rationale: `Vérification de la fiabilité continue en conditions réelles d'exploitation.`
          }
        ],
        visualVibe: 'Boîtier noir mat en aluminium extrudé, voyants d’état OLED discrets',
        innovationScore: 93,
        feasibilityScore: 92,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Audit Technique, Refactorisation & Modernisation par ${s}`,
        tagline: (s, c, sec) => `Mission d'expertise approfondie par ${s} pour assainir la dette technique et accélérer ${c}`,
        category: 'Audit & Conseil en Ingénierie Logicielle',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Mobilise l'expertise pointue de ${s} pour diagnostiquer et démanteler les blocages techniques de "${p}".`,
        solvesProblem: (p, c) => `Identifie les goulets d'étranglement cachés et remédie aux failles sous-jacentes de "${p}".`,
        supportsMission: (m, c) => `Restaure la vélocité et la sérénité nécessaires pour réaliser "${m}".`,
        features: (s, c) => [
          `Audit exhaustif du code source, des dépendances et de la sécurité`,
          `Plan d'action de refactorisation priorisé par impact commercial`,
          `Accompagnement et mentorat technique des équipes internes`,
          `Mise en place de normes de qualité logicielle mesurables`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit Statique & Dynamique de la Base de Code (${s})`,
            deliverable: `Rapport d'audit de santé technique avec cartographie des risques`,
            format: `Rapport d'audit technique détaillé PDF`,
            estimated_hours: 18,
            trade_rationale: `Détection des goulets de performance et des vulnérabilités critiques.`
          },
          {
            task_name: `Session de Refactorisation Ciblée sur les Modules Critiques`,
            deliverable: `Pull requests de nettoyage et restructuration des flux lents`,
            format: `Branches Git documentées & comparatifs de vélocité`,
            estimated_hours: 28,
            trade_rationale: `Amélioration immédiate des temps de calcul et réduction de la complexité cyclomatique.`
          },
          {
            task_name: `Établissement du Guide de Bonnes Pratiques Techniques`,
            deliverable: `Normes de développement, linters et règles d'intégration continue`,
            format: `Guide technique partagé & configurations automatisées`,
            estimated_hours: 14,
            trade_rationale: `Garantie que la dette technique ne se reforme pas dans les développements futurs.`
          }
        ],
        visualVibe: 'Rapports d’ingénierie impeccables, graphiques de benchmarks précis',
        innovationScore: 89,
        feasibilityScore: 98,
        impactScore: 92
      },
      {
        titleTemplate: (s, c) => `Pipeline CI/CD Automatisé & Infrastructure Cloud Évolutive de ${c}`,
        tagline: (s, c, sec) => `Automatisation complète des déploiements et sécurisation cloud par ${s}`,
        category: 'DevOps & Infrastructure as Code',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Automatise la chaîne de livraison et stabilise les serveurs pour éliminer les pannes de "${p}".`,
        solvesProblem: (p, c) => `Éradique les erreurs humaines de mise en production et garantit la haute disponibilité.`,
        supportsMission: (m, c) => `Offre une résilience 24/7 permettant l'expansion mondiale de "${m}".`,
        features: (s, c) => [
          `Pipelines de livraison continue (CI/CD) avec tests automatisés systématiques`,
          `Infrastructure déclarative (Terraform/Kubernetes) réplicable en quelques minutes`,
          `Supervision proactive et alertes automatiques avant impact utilisateur`,
          `Politique de sauvegardes chiffrées et plan de reprise d'activité (PRA)`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Définition de l'Infrastructure as Code (IaC) (${s})`,
            deliverable: `Scripts Terraform et manifestes Kubernetes versionnés`,
            format: `Dépôt Git d'infrastructure déclarative`,
            estimated_hours: 22,
            trade_rationale: `Reproductibilité parfaite des environnements sans dérive de configuration.`
          },
          {
            task_name: `Automatisation des Pipelines de Test & Déploiement Continu`,
            deliverable: `Workflows CI/CD sécurisés avec déploiement zéro-coupure (Zero-Downtime)`,
            format: `Configurations YAML GitHub Actions / GitLab CI`,
            estimated_hours: 24,
            trade_rationale: `Mise en production sécurisée en quelques clics sans interruption de service.`
          },
          {
            task_name: `Mise en Place de la Stack de Monitoring & Alertes`,
            deliverable: `Tableaux de bord d'observabilité Prometheus/Grafana opérationnels`,
            format: `Dashboards de télémétrie en temps réel`,
            estimated_hours: 16,
            trade_rationale: `Détection des anomalies de trafic ou mémoire avant toute dégradation.`
          }
        ],
        visualVibe: 'Tableaux de bord sombres Grafana, métriques temps réel luminescentes',
        innovationScore: 92,
        feasibilityScore: 96,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Passerelle API Haute Sécurité & Contrôle d'Accès pour ${c}`,
        tagline: (s, c, sec) => `Protection des endpoints et gestion des flux critiques par ${s}`,
        category: 'Sécurité Applicative & Passerelle API',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Verrouille les échanges de données et élimine les risques d'intrusion liés à "${p}".`,
        solvesProblem: (p, c) => `Protège l'intégrité des informations sensibles de ${c}.`,
        supportsMission: (m, c) => `Garantit la conformité et la confiance institutionnelle requises par "${m}".`,
        features: (s, c) => [
          `Chiffrement de bout en bout et jetons d'authentification stricts (mTLS, OAuth2)`,
          `Limiteur de débit (Rate limiting) et protection anti-DDoS dynamique`,
          `Traçabilité infalsifiable de chaque requête entrante et sortante`,
          `Validation stricte des schémas de données à l'entrée du système`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception de la Passerelle d'Authentification & Rôles (RBAC)`,
            deliverable: `Microservice de gestion d'identités et contrôle d'accès granulaire`,
            format: `Code source de la passerelle & politiques IAM`,
            estimated_hours: 26,
            trade_rationale: `Garantie que chaque utilisateur n'accède qu'aux ressources strictement autorisées.`
          },
          {
            task_name: `Intégration des Pare-Feux Applicatifs (WAF) & Rate Limiting`,
            deliverable: `Règles de filtrage actif et blocage des charges suspectes`,
            format: `Configurations de proxy inverse (Kong/Envoy) testées`,
            estimated_hours: 20,
            trade_rationale: `Protection contre l'asphyxie des serveurs par des requêtes malveillantes.`
          },
          {
            task_name: `Audit de Pénétration & Validation des Chiffrements`,
            deliverable: `Rapport de résistance cryptographique et d'étanchéité des endpoints`,
            format: `Rapport d'audit de sécurité des API`,
            estimated_hours: 16,
            trade_rationale: `Validation de conformité avant ouverture aux partenaires externes.`
          }
        ],
        visualVibe: 'Symboles cryptographiques discrets, vert émeraude de sécurité, rigueur technique',
        innovationScore: 93,
        feasibilityScore: 94,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Boîte Noire Télémétrique & Capteur Terrain Embarqué de ${c}`,
        tagline: (s, c, sec) => `Enregistreur physique de paramètres d'exploitation conçu par ${s} pour ${sec}`,
        category: 'Équipement Matériel & Journalisation Physique',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Capture la vérité terrain dans un boîtier physique inviolable pour résoudre "${p}".`,
        solvesProblem: (p, c) => `Offre une traçabilité matérielle incontestable face aux litiges de "${p}".`,
        supportsMission: (m, c) => `Apporte la preuve irréfutable de conformité nécessaire à "${m}".`,
        features: (s, c) => [
          `Boîtier physique scellé avec mémoire flash chiffrée résistante`,
          `Acquisition continue des flux capteurs sans dépendance au réseau`,
          `Horodatage cryptographique matériel des événements`,
          `Transmission différée dès détection d'une connexion réseau valide`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Assemblage Matériel de l'Enregistreur Autonome (${s})`,
            deliverable: `Boîtier physique instrumenté et validé thermiquement`,
            format: `Module physique prêt pour déploiement`,
            estimated_hours: 22,
            trade_rationale: `Conception résistante aux vibrations et coupures d'alimentation impromptues.`
          },
          {
            task_name: `Programmation du Journaliseur Chiffré & Horodatage`,
            deliverable: `Firmware d'enregistrement continu en mémoire circulaire sécurisée`,
            format: `Code source bas niveau C & pilotes de mémoire flash`,
            estimated_hours: 28,
            trade_rationale: `Prévention absolue de la corruption des données lors d'extinctions brutales.`
          },
          {
            task_name: `Tests d'Extraction Sécurisée & Contrôle d'Intégrité`,
            deliverable: `Outil d'audit et vérification des signatures d'enregistrement`,
            format: `Application d'extraction de données & rapport de test`,
            estimated_hours: 14,
            trade_rationale: `Garantie que les logs ne peuvent être altérés par aucun tiers.`
          }
        ],
        visualVibe: 'Boîtier métallique scellé, visserie torx industrielle, étiquetage laser',
        innovationScore: 91,
        feasibilityScore: 93,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Programme d'Éco-Conception Numérique & Optimisation FinOps de ${c}`,
        tagline: (s, c, sec) => `Réduction drastique des consommations cloud et de l'empreinte carbone par ${s}`,
        category: 'Green IT & Optimisation des Coûts',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p, m, c) => `Allège le code et restructure les ressources cloud pour délester ${c} du fardeau financier de "${p}".`,
        solvesProblem: (p, c) => `Réduit les factures d'infrastructure de 30% à 50% tout en boostant la rapidité de "${p}".`,
        supportsMission: (m, c) => `Assure la rentabilité et la conformité environnementale au cœur de "${m}".`,
        features: (s, c) => [
          `Audit fin des coûts par service cloud et détection des ressources dormantes`,
          `Optimisation des requêtes et diminution drastique des cycles processeur gaspillés`,
          `Extinction automatisée des environnements de test hors heures ouvrées`,
          `Bilan d'émissions de carbone numérique et plan de sobriété validé`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit de Facturation Cloud & Détection des Gaspillages (${s})`,
            deliverable: `Rapport détaillé d'allocation des coûts et matrice de réduction budgétaire`,
            format: `Dossier d'audit FinOps avec recommandations chiffrées`,
            estimated_hours: 16,
            trade_rationale: `Repérage immédiat des surdimensionnements de serveurs et stockages inutilisés.`
          },
          {
            task_name: `Optimisation du Code & Allègement des Requêtes Gourmandes`,
            deliverable: `Code réécrit pour consommer 40% de CPU et mémoire en moins`,
            format: `Branches de code optimisées & métriques de comparaison`,
            estimated_hours: 26,
            trade_rationale: `Augmentation de l'efficience algorithmique pour baisser les besoins de serveurs.`
          },
          {
            task_name: `Mise en Place de Politiques d'Auto-Scaling Économe`,
            deliverable: `Règles automatisées d'allocation dynamique et rapport d'économie d'énergie`,
            format: `Scripts d'automatisation cloud & dashboard RSE`,
            estimated_hours: 16,
            trade_rationale: `Ajustement automatique des ressources à la seconde près selon l'affluence réelle.`
          }
        ],
        visualVibe: 'Écrans d’analyse budgétaire épurés, vert d’éco-conception, typographie sobre',
        innovationScore: 92,
        feasibilityScore: 97,
        impactScore: 95
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: DESIGN, CRÉATION & UX/UI
  // =========================================================================
  private static getDesignUxArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Design System Centralisé & Expérience Utilisateur Haute Fidélité de ${c}`,
        tagline: (s, c, sec) => `Unification des parcours et création de la bibliothèque de composants par ${s} pour ${sec}`,
        category: 'Design d’Interface & Design System',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Restructure l'ergonomie visuelle et l'architecture d'information pour éliminer l'incompréhension de "${p}".`,
        solvesProblem: (p, c) => `Supprime les frictions de parcours et décuple le taux de conversion sur "${p}".`,
        supportsMission: (m, c) => `Propage une image de marque d'excellence propulsant "${m}".`,
        features: (s, c) => [
          `Bibliothèque de composants Figma haute fidélité modulaire et documentée`,
          `Design tokens synchronisables directement dans le code des développeurs`,
          `Parcours responsive testés et adaptés du smartphone à l'écran 4K`,
          `Conformité totale avec les normes internationales d'accessibilité (WCAG AAA)`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Recherche Utilisateur & Cartographie des Parcours UX (${s})`,
            deliverable: `User flows détaillés et wireframes basse fidélité validés`,
            format: `Figma & Dossier d'architecture de l'information`,
            estimated_hours: 22,
            trade_rationale: `Identification précise des zones d'hésitation et d'abandon des utilisateurs.`
          },
          {
            task_name: `Conception des Maquettes UI Haute Fidélité & Système Typographique`,
            deliverable: `Écrans maîtres haute définition avec variantes d'état (hover, active, disabled)`,
            format: `Fichiers Figma maîtres éditables avec styles globaux`,
            estimated_hours: 32,
            trade_rationale: `Création d'une identité visuelle moderne et rassurante génératrice d'engagement.`
          },
          {
            task_name: `Création de la Librairie de Design Tokens & Guide de Livraison (Handoff)`,
            deliverable: `Spécifications techniques pour les développeurs front-end et tokens CSS/JSON`,
            format: `Export Storybook / Figma Tokens & documentation`,
            estimated_hours: 18,
            trade_rationale: `Accélération du travail des développeurs et garantie de conformité pixel-perfect.`
          }
        ],
        visualVibe: 'Grilles géométriques suisses rigoureuses, contrastes typographiques élégants',
        innovationScore: 94,
        feasibilityScore: 96,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Borne Interactive Tactile & Signalétique Phygitale de ${c}`,
        tagline: (s, c, sec) => `Dispositif d'accueil physique avec interface graphique immersive conçu par ${s}`,
        category: 'Interface Phygitale & Borne d’Accueil',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Conçoit l'interface physique et les visuels de guidage sur site pour résoudre le blocage de "${p}".`,
        solvesProblem: (p, c) => `Oriente les usagers en temps réel et désengorge les files d'attente de "${p}".`,
        supportsMission: (m, c) => `Matérialise concrètement l'innovation sur les lieux d'exploitation de "${m}".`,
        features: (s, c) => [
          `Châssis physique ergonomique adapté à toutes les hauteurs et morphologies`,
          `Interface tactile fluide à grands éléments facilement cliquables`,
          `Signalétique lumineuse d'indication visuelle à distance`,
          `Système d'impression de tickets ou badges QR code instantané`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Étude d'Ergonomie Spatiale & Habillage du Totem Physique (${s})`,
            deliverable: `Plans d'habillage graphique et gabarit d'intégration physique`,
            format: `Plans vectoriels d'impression & rendus 3D du totem`,
            estimated_hours: 20,
            trade_rationale: `Prise en compte des angles de vision et des contraintes d'éclairage ambiant.`
          },
          {
            task_name: `Design Visuel de l'Interface de Borne & Micro-Interactions`,
            deliverable: `Écrans tactiles à fort contraste avec animations de transition immédiates`,
            format: `Prototypes animés Figma / Protopie pour écran tactile`,
            estimated_hours: 28,
            trade_rationale: `Navigation ultra-intuitive permettant à n'importe quel novice d'accomplir son action en 30s.`
          },
          {
            task_name: `Recette Utilisateur In Situ & Ajustements Ergonomiques`,
            deliverable: `Rapport de tests de passage et optimisations de taille de zones cliquables`,
            format: `Rapport d'essais terrain et correctifs appliqués`,
            estimated_hours: 14,
            trade_rationale: `Validation que le totem résiste aux reflets solaires et à un flux continu d'usagers.`
          }
        ],
        visualVibe: 'Monolithes épurés en métal mat, écrans haute luminosité, iconographie géante',
        innovationScore: 92,
        feasibilityScore: 94,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Étude UX Approfondie & Diagnostic d'Usabilité par ${s}`,
        tagline: (s, c, sec) => `Campagne d'interviews et d'analyses comportementales par ${s} pour lever les freins de ${c}`,
        category: 'Recherche Utilisateur & Audit UX',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Explore scientifiquement les comportements des usagers pour mettre à nu les causes profondes de "${p}".`,
        solvesProblem: (p, c) => `Remplace les suppositions par des données probantes pour résoudre définitivement "${p}".`,
        supportsMission: (m, c) => `Sécurise les investissements futurs en assurant l'alignement avec les usagers pour "${m}".`,
        features: (s, c) => [
          `Entretiens utilisateurs qualitatifs enregistrés et analysés en profondeur`,
          `Tests d'utilisabilité modérés avec enregistrement du parcours oculaire`,
          `Cartographie d'empathie et personas basés sur la réalité terrain`,
          `Matrice d'impact-effort priorisant les chantiers à forte rentabilité`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Préparation & Conduite des Sessions de Tests Utilisateurs (${s})`,
            deliverable: `Grille de test, protocole d'observation et animation de 12 entretiens`,
            format: `Enregistrements vidéo annotés & synthèses de verbatim`,
            estimated_hours: 24,
            trade_rationale: `Collecte directe des difficultés rencontrées par de vrais utilisateurs.`
          },
          {
            task_name: `Analyse des Données Comportementales & Cartographie des Friction Points`,
            deliverable: `Rapport d'audit UX avec taux de réussite aux tâches et temps moyen de complétion`,
            format: `Dossier de recherche utilisateur illustré PDF`,
            estimated_hours: 20,
            trade_rationale: `Identification chirurgicale des écrans où l'utilisateur se sent perdu.`
          },
          {
            task_name: `Restitution Stratégique & Matrice de Recommandations d'Action`,
            deliverable: `Plan de remédiation UX priorisé présenté au comité de direction de ${c}`,
            format: `Présentation exécutive & feuille de route UX`,
            estimated_hours: 14,
            trade_rationale: `Fourniture d'une feuille de route claire pour guider les développeurs et marketeurs.`
          }
        ],
        visualVibe: 'Diagrammes de Sankey clairs, citations utilisateurs mises en valeur, sobriété analytique',
        innovationScore: 89,
        feasibilityScore: 98,
        impactScore: 93
      },
      {
        titleTemplate: (s, c) => `Suite d'Animations Motion Design & Vidéo Explicative de ${c}`,
        tagline: (s, c, sec) => `Création d'actifs animés 2D/3D percutants par ${s} pour clarifier l'offre de ${c}`,
        category: 'Motion Design & Contenu Visuel Dynamique',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Vulgarise et dynamise les concepts complexes par le mouvement pour éliminer l'incompréhension de "${p}".`,
        solvesProblem: (p, c) => `Capte l'attention et transmet la proposition de valeur en moins de 60 secondes.`,
        supportsMission: (m, c) => `Booste la notoriété et la mémorisation pour réussir "${m}".`,
        features: (s, c) => [
          `Vidéo explicative héroïque rythmée avec synchronisation sonore sur-mesure`,
          `Boucles d'animations Lottie ultra-légères intégrées directement dans le site web`,
          `Déclinaisons aux formats réseaux sociaux (16:9, 9:16 vertical, 1:1 carré)`,
          `Direction artistique visuelle alignée avec la charte haut de gamme de la marque`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Écriture du Storyboard & Direction Artistique Visuelle (${s})`,
            deliverable: `Planches de storyboard détaillées avec intentions de mouvement et texte voix off`,
            format: `Storyboard vectoriel complet & moodboard d'animation`,
            estimated_hours: 20,
            trade_rationale: `Structuration narrative garantissant un impact émotionnel et pédagogique maximal.`
          },
          {
            task_name: `Animation Graphique & Rendu des Séquences Maîtresses (After Effects)`,
            deliverable: `Animation complète haute définition 4K avec courbes de transition fluides`,
            format: `Fichiers sources After Effects & exports ProRes master`,
            estimated_hours: 32,
            trade_rationale: `Chorégraphie visuelle rigoureuse donnant du dynamisme et de la prestance à ${c}.`
          },
          {
            task_name: `Export des Micro-Animations Lottie pour Intégration Web/App`,
            deliverable: `Package de fichiers JSON vectoriels ultra-légers prêts pour les développeurs`,
            format: `Fichiers Lottie .json & guide d'implémentation code`,
            estimated_hours: 14,
            trade_rationale: `Garantie d'animations interactives ultra-rapides sans alourdir le temps de chargement web.`
          }
        ],
        visualVibe: 'Cinématique fluide, transitions morphiques élégantes, palettes de couleurs vives',
        innovationScore: 93,
        feasibilityScore: 95,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Refonte de la Charte de Marque & Identité Visuelle Globale de ${c}`,
        tagline: (s, c, sec) => `Création du nouveau langage visuel et du Brand Book par ${s} pour dominer le secteur ${sec}`,
        category: 'Identité de Marque & Stratégie Visuelle',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Réinvente l'expression graphique et le prestige perçu pour surpasser le blocage de "${p}".`,
        solvesProblem: (p, c) => `Restaure une image forte et mémorable mettant fin au déficit de visibilité de "${p}".`,
        supportsMission: (m, c) => `Positionne ${c} en leader incontesté sur son marché pour "${m}".`,
        features: (s, c) => [
          `Nouveau logotype géométrique et système de signes distinctifs déclinables`,
          `Palette chromatique propriétaire et système typographique statutaire`,
          `Brand Book complet régissant tous les points de contact digitaux et physiques`,
          `Kits de templates prêts à l'emploi pour les réseaux, présentations et documents officiels`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Exploration Conceptuelle & Création des Pistes d'Identité (${s})`,
            deliverable: `Trois territoires de marque visuels complets présentés au comité de direction`,
            format: `Planches d'exploration de marque & maquettes de mise en situation`,
            estimated_hours: 26,
            trade_rationale: `Recherche graphique approfondie pour ancrer la singularité de ${c}.`
          },
          {
            task_name: `Finalisation Vectorielle du Système d'Identité & Typographie`,
            deliverable: `Logotype décliné sous toutes ses formes, icônes personnalisées et règles d'usage`,
            format: `Package de fichiers vectoriels SVG/EPS & polices web optimisées`,
            estimated_hours: 24,
            trade_rationale: `Création d'actifs graphiques parfaits utilisables sur tout support sans distorsion.`
          },
          {
            task_name: `Rédaction du Brand Book & Gabarits Opérationnels d'Équipe`,
            deliverable: `Guide de normes graphiques complet de 60+ pages et kits Canva/Figma`,
            format: `Brand Book PDF interactif & templates prêts à l'emploi`,
            estimated_hours: 18,
            trade_rationale: `Autonomie totale des équipes pour produire des contenus toujours conformes.`
          }
        ],
        visualVibe: 'Minimalisme luxueux, typographie sculpturale, contrastes saisissants',
        innovationScore: 91,
        feasibilityScore: 97,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Packaging Intelligent & Unboxing Phygital pour les Produits de ${c}`,
        tagline: (s, c, sec) => `Design volumique de conditionnement avec puces NFC et réalité augmentée par ${s}`,
        category: 'Packaging Structurel & Expérience Unboxing',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Sublime le premier contact physique du client avec le produit pour vaincre "${p}".`,
        solvesProblem: (p, c) => `Transforme un déballage banal en un moment de conversion et de fidélisation mémorable.`,
        supportsMission: (m, c) => `Élève la valeur perçue de l'offre pour garantir "${m}".`,
        features: (s, c) => [
          `Boîte structurelle sur-mesure découpée au millimètre sans plastique`,
          `Intégration discrète d'une puce NFC ouvrant directement l'application de ${c}`,
          `Matériaux éco-responsables nobles (carton teinté masse, dorure à chaud discrète)`,
          `Guide de démarrage rapide sérigraphié à l'intérieur du rabat`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Étude des Lignes de Découpe (Dieline) & Prototypage Papier (${s})`,
            deliverable: `Gabarit vectoriel de pliage à plat et maquette physique en blanc assemblée`,
            format: `Fichiers vectoriels Illustrator de découpe & prototype papier`,
            estimated_hours: 20,
            trade_rationale: `Optimisation du pliage pour un montage rapide en atelier sans colle toxique.`
          },
          {
            task_name: `Graphisme du Packaging & Intégration de la Connectivité NFC`,
            deliverable: `Fichiers d'impression haute définition 300 DPI CMJN avec vernis sélectif`,
            format: `Fichiers de photogravure & puce NFC programmée`,
            estimated_hours: 24,
            trade_rationale: `Harmonie parfaite entre l'élégance visuelle et l'interaction digitale instantanée.`
          },
          {
            task_name: `Validation de la Résistance au Transport & Tests Postaux`,
            deliverable: `Rapport d'essais de chute et d'écrasement pour garantir l'intégrité du produit`,
            format: `Attestation de résistance d'emballage`,
            estimated_hours: 12,
            trade_rationale: `Assurance que chaque client reçoit un colis irréprochable.`
          }
        ],
        visualVibe: 'Textures papier feutré, gaufrage subtil, pliages architecturaux parfaits',
        innovationScore: 90,
        feasibilityScore: 96,
        impactScore: 93
      },
      {
        titleTemplate: (s, c) => `Micro-Copie d'Interface (UX Writing) & Ton de Voix Produit de ${c}`,
        tagline: (s, c, sec) => `Rédaction de l'ensemble des textes d'interface par ${s} pour guider avec bienveillance les utilisateurs`,
        category: 'UX Writing & Content Design',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Clarifie chaque mot, bouton et message pour éliminer la confusion entourant "${p}".`,
        solvesProblem: (p, c) => `Fait disparaître les doutes des utilisateurs et réduit les sollicitations au support client.`,
        supportsMission: (m, c) => `Insuffle de la confiance et de la clarté indispensables à "${m}".`,
        features: (s, c) => [
          `Audit et réécriture de tous les libellés de l'interface (boutons, infobulles, erreurs)`,
          `Guide de style rédactionnel (Tone of Voice) adapté à la personnalité de la marque`,
          `Messages d'erreur constructifs indiquant immédiatement la solution à l'utilisateur`,
          `Parcours d'onboarding textuel progressif et déculpabilisant`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit Éditorial de l'Interface Existante & Détection du Jargon (${s})`,
            deliverable: `Inventaire des textes ambigus ou anxiogènes et propositions de simplification`,
            format: `Matrice comparative des textes actuels vs recommandés`,
            estimated_hours: 16,
            trade_rationale: `Éradication du vocabulaire technique opaque rejeté par les utilisateurs.`
          },
          {
            task_name: `Rédaction Complète de la Micro-Copie de l'Application`,
            deliverable: `Textes validés pour chaque écran, modale et message système`,
            format: `Fichiers de contenus organisés par parcours (JSON/Figma Strings)`,
            estimated_hours: 22,
            trade_rationale: `Formulation concise et bienveillante incitant naturellement à l'action.`
          },
          {
            task_name: `Création du Guide de Style UX Writing de la Marque`,
            deliverable: `Règles d'écriture d'interface pérennes pour les futures équipes produit`,
            format: `Guide de rédaction UX partagé Notion / PDF`,
            estimated_hours: 14,
            trade_rationale: `Garantie d'une voix cohérente et uniforme sur tous les futurs développements.`
          }
        ],
        visualVibe: 'Textes percutants ciselés, mise en page aérée, pédagogie empathique',
        innovationScore: 91,
        feasibilityScore: 98,
        impactScore: 94
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: MARKETING DIGITAL & GROWTH
  // =========================================================================
  private static getMarketingGrowthArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Moteur d'Acquisition Multicanal & Machine de Croissance de ${c}`,
        tagline: (s, c, sec) => `Déploiement de funnels de conversion ultra-ciblés par ${s} pour conquérir le secteur ${sec}`,
        category: 'Acquisition Digitale & Funnels de Vente',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Structure et automatise l'acquisition de trafic qualifié pour pulvériser le frein de "${p}".`,
        solvesProblem: (p, c) => `Génère un flux prédictible de prospects chauds pour mettre fin à "${p}".`,
        supportsMission: (m, c) => `Débloque la croissance rapide des revenus attendue pour "${m}".`,
        features: (s, c) => [
          `Funnels de vente automatisés avec tests A/B continus des pages de capture`,
          `Campagnes d'acquisition payante pilotées au retour sur dépense publicitaire (ROAS)`,
          `Tracking serveur résilient contournant les bloqueurs et restrictions de cookies`,
          `Segmentation comportementale déclenchant des scénarios personnalisés en temps réel`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Cartographie du Tunnel d'Acquisition & Architecture des Campagnes (${s})`,
            deliverable: `Plan de tracking, schéma du funnel et paramétrage des outils d'attribution`,
            format: `Dossier de stratégie d'acquisition & schémas Miro`,
            estimated_hours: 22,
            trade_rationale: `Définition des points de passage obligés pour maximiser le taux de qualification.`
          },
          {
            task_name: `Création & Déploiement des Pages de Vente à Forte Conversion`,
            deliverable: `Landing pages responsives optimisées avec copywriting persuasif`,
            format: `Pages web déployées & configurations de tests A/B`,
            estimated_hours: 28,
            trade_rationale: `Capture de coordonnées avec un taux de transformation visé supérieur à 15%.`
          },
          {
            task_name: `Optimisation Continue des Enchères & Rapport de Rentabilité (ROAS)`,
            deliverable: `Ajustement algorithmique des dépenses publicitaires et tableau de bord en direct`,
            format: `Tableau de bord Looker Studio & bilan mensuel d'acquisition`,
            estimated_hours: 18,
            trade_rationale: `Baisse du coût d'acquisition client (CAC) et maximisation de la rentabilité nette.`
          }
        ],
        visualVibe: 'Courbes de croissance ascendantes, dashboards publicitaires précis, dynamisme',
        innovationScore: 93,
        feasibilityScore: 96,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Kit Média Physique & Dispositif d'Activation Street/Event pour ${c}`,
        tagline: (s, c, sec) => `Activation terrain avec supports imprimés connectés conçue par ${s} pour capturer des prospects`,
        category: 'Activation Terrain & Print Connecté',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p, m, c) => `Relie les événements réels au tunnel digital de ${c} pour débloquer "${p}".`,
        solvesProblem: (p, c) => `Capte l'attention directe des décideurs dans le monde physique pour éliminer "${p}".`,
        supportsMission: (m, c) => `Génère des partenariats et des leads de haut niveau indispensables à "${m}".`,
        features: (s, c) => [
          `Supports physiques de prestige équipés de QR codes dynamiques personnalisés`,
          `Carte de visite connectée NFC transmettant instantanément le dossier d'offre`,
          `Kakémonos et totems événementiels intégrant des mécanismes d'incitation immédiate`,
          `Attribution en temps réel des leads générés lors des salons et rencontres`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception Graphique des Actifs Événementiels Connectés (${s})`,
            deliverable: `Fichiers d'impression haute définition pour stands, cartes NFC et dépliants`,
            format: `Fichiers d'impression HD 300 DPI avec repères de coupe`,
            estimated_hours: 18,
            trade_rationale: `Création de supports tangibles marquants incitant au scan immédiat.`
          },
          {
            task_name: `Configuration des Redirections Dynamiques & Tracking Événementiel`,
            deliverable: `Système de routage personnalisé avec attribution par salon ou commercial`,
            format: `Générateur de QR codes traqués & API de redirection`,
            estimated_hours: 16,
            trade_rationale: `Mesure exacte du retour sur investissement de chaque événement physique.`
          },
          {
            task_name: `Kit de Briefing pour les Équipes Terrain & Bilan d'Acquisition`,
            deliverable: `Guide de pitch rapide pour les commerciaux et rapport de contacts capturés`,
            format: `Fiche mémo plastifiée & rapport d'analyse de contacts`,
            estimated_hours: 12,
            trade_rationale: `Alignement des équipes sur les objectifs chiffrés de collecte de prospects.`
          }
        ],
        visualVibe: 'Impression velours soignée, vernis sélectifs, intégration discrète de puces NFC',
        innovationScore: 90,
        feasibilityScore: 97,
        impactScore: 92
      },
      {
        titleTemplate: (s, c) => `Audit Stratégique de Référencement & Domination Sémantique de ${c}`,
        tagline: (s, c, sec) => `Stratégie de contenu SEO d'autorité et netlinking d'élite déployée par ${s}`,
        category: 'Conseil SEO & Stratégie d’Autorité',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p, m, c) => `Positionne durablement ${c} au sommet des recherches sans dépendre des budgets publicitaires face à "${p}".`,
        solvesProblem: (p, c) => `Assure une visibilité organique continue face aux concurrents pour éradiquer "${p}".`,
        supportsMission: (m, c) => `Bâtit une position d'autorité incontournable sur le secteur pour "${m}".`,
        features: (s, c) => [
          `Audit technique SEO sans compromis (vitesse, indexation, structure de liens)`,
          `Cartographie sémantique ciblant les requêtes à forte intention d'achat commercial`,
          `Plan de rédaction de contenus piliers à forte valeur ajoutée`,
          `Campagne d'acquisition de liens externes d'autorité (netlinking éthique)`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit Technique On-Site & Analyse des Facteurs Bloquants (${s})`,
            deliverable: `Rapport exhaustif des erreurs de crawl, balisages manquants et lenteurs`,
            format: `Rapport technique SEO & tickets de correctifs pour développeurs`,
            estimated_hours: 20,
            trade_rationale: `Dégagement immédiat des freins empêchant les moteurs d'indexer le site.`
          },
          {
            task_name: `Recherche Sémantique Avancée & Arborescence en Cocons`,
            deliverable: `Matrice de 100+ mots-clés stratégiques organisés par silos thématiques`,
            format: `Classeur Excel d'analyse sémantique & briefs rédactionnels`,
            estimated_hours: 24,
            trade_rationale: `Ciblage des expressions exactes utilisées par les décideurs du secteur ${sec}.`
          },
          {
            task_name: `Stratégie d'Autorité Off-Site & Netlinking Haute Qualité`,
            deliverable: `Plan d'acquisition de backlinks thématiques et relations presse digitales`,
            format: `Feuille de route de netlinking & suivi de popularité de domaine`,
            estimated_hours: 16,
            trade_rationale: `Hausse du score de confiance et d'autorité du site auprès des moteurs.`
          }
        ],
        visualVibe: 'Matrices sémantiques ordonnées, graphiques de progression de positions nets',
        innovationScore: 91,
        feasibilityScore: 98,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Moteur de Rétention CRM & Marketing Relationnel Automatisé de ${c}`,
        tagline: (s, c, sec) => `Séquences d'emailing comportementales et fidélisation par ${s} pour maximiser la LTV`,
        category: 'CRM & Marketing Automation',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Réactive les clients existants et automatise le réachat pour résoudre la stagnation de "${p}".`,
        solvesProblem: (p, c) => `Multiplie la valeur vie client (LTV) et stoppe l'érosion des clients sur "${p}".`,
        supportsMission: (m, c) => `Sécurise la rentabilité à long terme nécessaire pour financer "${m}".`,
        features: (s, c) => [
          `Scénarios d'automatisation déclenchés par les actions réelles des clients`,
          `Segmentation dynamique RFM (Récence, Fréquence, Montant)`,
          `Emails transactionnels et promotionnels au design responsive irréprochable`,
          `Système prédictif alertant sur les clients à risque de départ (churn)`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Segmentation Avancée de la Base de Données Clients (${s})`,
            deliverable: `Création des cohortes et segments comportementaux dans le CRM`,
            format: `Arborescence de segmentation CRM & filtres dynamiques`,
            estimated_hours: 18,
            trade_rationale: `Personnalisation chirurgicale des messages selon l'historique d'achat.`
          },
          {
            task_name: `Rédaction & Intégration des Séquences Automatisées Piliers`,
            deliverable: `Packs de templates d'emails responsive avec copywriting de fidélisation`,
            format: `Templates HTML testés sur tous clients de messagerie`,
            estimated_hours: 26,
            trade_rationale: `Génération continue de réachats sans action manuelle des équipes de ${c}.`
          },
          {
            task_name: `Optimisation des Taux de Délivrabilité & Tests A/B d'Objets`,
            deliverable: `Configuration SPF/DKIM/DMARC et protocole de réchauffement de domaine`,
            format: `Rapport de délivrabilité & planning de tests continus`,
            estimated_hours: 14,
            trade_rationale: `Garantie que 99% des messages arrivent en boîte de réception principale.`
          }
        ],
        visualVibe: 'Templates d’emails épurés et lisibles, métriques d’ouverture et de clic au vert',
        innovationScore: 90,
        feasibilityScore: 97,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Programme d'Affiliation & Réseau de Partenaires d'Affaires pour ${c}`,
        tagline: (s, c, sec) => `Création d'un écosystème d'apporteurs d'affaires rémunérés au résultat par ${s}`,
        category: 'Partenariats & Affiliation à la Performance',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Fédère une armée d'ambassadeurs externes pour contourner le goulot d'acquisition de "${p}".`,
        solvesProblem: (p, c) => `Décuple la force de frappe commerciale sans coût fixe initial face à "${p}".`,
        supportsMission: (m, c) => `Multiplie la pénétration de marché requise pour réussir "${m}".`,
        features: (s, c) => [
          `Plateforme d'affiliation automatisée avec tracking irréfutable des ventes`,
          `Kits marketing prêts à l'emploi fournis aux partenaires et prescripteurs`,
          `Grille de commissions progressive stimulant les plus gros producteurs`,
          `Paiements P2P automatisés des commissions sans frais`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Structure Juridique & Règlements du Programme Partenaire (${s})`,
            deliverable: `Conditions générales d'affiliation et barème de rémunération`,
            format: `Contrat d'affiliation & grille de commissions PDF`,
            estimated_hours: 16,
            trade_rationale: `Protection légale et attractivité financière du programme.`
          },
          {
            task_name: `Création du Kit Promotionnel Partenaires (Assets, Bannières, Copy)`,
            deliverable: `Banque d'actifs marketing prête pour les affiliés (bannières, argumentaires)`,
            format: `Portail de ressources affiliés & modèles prêts à diffuser`,
            estimated_hours: 22,
            trade_rationale: `Facilitation du travail des partenaires pour accélérer les premières ventes.`
          },
          {
            task_name: `Recrutement & Activation des 50 Premiers Partenaires Clés`,
            deliverable: `Campagne de prospection ciblée et contractualisation d'ambassadeurs majeurs`,
            format: `Rapport de recrutement d'affiliés & suivi des premières conversions`,
            estimated_hours: 20,
            trade_rationale: `Démarrage immédiat du flux de chiffre d'affaires apporté par des tiers.`
          }
        ],
        visualVibe: 'Portail partenaire intuitif, graphiques de commissions motivants, clarté',
        innovationScore: 92,
        feasibilityScore: 96,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Machine de Prospection B2B Automatisée & Cold Outreach de ${c}`,
        tagline: (s, c, sec) => `Séquences de prospection multicanale personnalisée par ${s} pour signer des contrats majeurs`,
        category: 'Génération de Leads & Prospection B2B',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Automatise la prise de contact directe avec les décideurs pour résoudre le vide de pipeline de "${p}".`,
        solvesProblem: (p, c) => `Génère des rendez-vous qualifiés quotidiens pour mettre fin à l'incertitude de "${p}".`,
        supportsMission: (m, c) => `Alimente les commerciaux avec les grands comptes ciblés par "${m}".`,
        features: (s, c) => [
          `Base de données de contacts décisionnaires vérifiée à 98% de délivrabilité`,
          `Scénarios multicanaux coordonnés combinant Emailing personnalisé et interactions LinkedIn`,
          `Système de relance intelligent s'interrompant dès que le prospect répond`,
          `Transmission automatique des réponses positives dans l'agenda des commerciaux`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Ciblage Chirurgical & Extraction de la Base Décisionnaires (${s})`,
            deliverable: `Fichier nettoyé de 1 000 contacts qualifiés (Directeurs, Décideurs du secteur ${sec})`,
            format: `Base de données enrichie CSV/CRM avec emails vérifiés`,
            estimated_hours: 18,
            trade_rationale: `Élimination du gaspillage sur des profils n'ayant pas le pouvoir de décision.`
          },
          {
            task_name: `Rédaction des Séquences de Prospection Haut de Gamme`,
            deliverable: `Séquences de 4 messages personnalisés axés sur la valeur et les problèmes de ${sec}`,
            format: `Gabarits de messages prêts pour envoi automatisé`,
            estimated_hours: 20,
            trade_rationale: `Copywriting respectueux et pertinent incitant à échanger par téléphone.`
          },
          {
            task_name: `Configuration Technique des Boîtes Dédiées & Lancement des Vagues`,
            deliverable: `Domaines secondaires configurés avec warm-up actif et synchronisation CRM`,
            format: `Plateforme de cold email connectée & alertes de réponse active`,
            estimated_hours: 16,
            trade_rationale: `Préservation absolue de la réputation du domaine principal de ${c}.`
          }
        ],
        visualVibe: 'Boîtes de réception bien tenues, messages clairs et concis, agendas remplis',
        innovationScore: 93,
        feasibilityScore: 95,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Refonte des Pages de Vente & Optimisation du Taux de Conversion (CRO) de ${c}`,
        tagline: (s, c, sec) => `Audit des frictions d'achat et refonte persuasive par ${s} pour doubler les ventes`,
        category: 'Optimisation de Conversion (CRO) & Copywriting',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Dissèque le comportement des visiteurs pour éliminer les abandons causés par "${p}".`,
        solvesProblem: (p, c) => `Double le chiffre d'affaires à trafic égal en supprimant les hésitations sur "${p}".`,
        supportsMission: (m, c) => `Maximise la rentabilité de chaque visiteur pour financer l'ambition de "${m}".`,
        features: (s, c) => [
          `Analyse par cartes de chaleur (Heatmaps) et enregistrements de sessions visiteurs`,
          `Réécriture complète des arguments de vente selon les formules psychologiques éprouvées`,
          `Simplification drastique des formulaires et processus de paiement`,
          `Rassurances, garanties et preuves sociales mises en avant aux moments clés`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit Heuristique & Analyse des Cartes de Chaleur (${s})`,
            deliverable: `Rapport visuel identifiant les 5 plus gros freins à l'achat sur les pages actuelles`,
            format: `Rapport de diagnostic CRO annoté`,
            estimated_hours: 18,
            trade_rationale: `Observation scientifique de l'endroit exact où les clients bloquent.`
          },
          {
            task_name: `Réécriture Persuasive des Titres, Arguments & Appels à l'Action`,
            deliverable: `Nouveaux textes de vente percutants avec traitement des objections majeures`,
            format: `Document de copywriting prêt pour intégration`,
            estimated_hours: 24,
            trade_rationale: `Connexion immédiate avec les désirs et inquiétudes des prospects.`
          },
          {
            task_name: `Mise en Place du Test A/B & Mesure de l'Augmentation du Chiffre d'Affaires`,
            deliverable: `Déploiement de la version optimisée et calcul du surplus de conversion`,
            format: `Rapport statistique de test A/B validé`,
            estimated_hours: 16,
            trade_rationale: `Preuve chiffrée indiscutable de la hausse de rentabilité apportée à ${c}.`
          }
        ],
        visualVibe: 'Cartes de chaleur colorées, pages de vente aérées, clarté absolue des prix',
        innovationScore: 91,
        feasibilityScore: 97,
        impactScore: 96
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: RÉSEAUX SOCIAUX & COMMUNAUTÉ
  // =========================================================================
  private static getSocialCommunityArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Ligne Éditoriale Stratégique & Studio Social Media de ${c}`,
        tagline: (s, c, sec) => `Production continue de contenus viraux et engagement communautaire par ${s} pour ${sec}`,
        category: 'Stratégie Social Media & Création de Contenus',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p, m, c) => `Mobilise les codes des réseaux sociaux pour donner une voix engageante à ${c} face à "${p}".`,
        solvesProblem: (p, c) => `Rend ${c} omniprésente et attractive pour briser le silence de "${p}".`,
        supportsMission: (m, c) => `Construit la communauté engagée essentielle au rayonnement de "${m}".`,
        features: (s, c) => [
          `Calendrier éditorial mensuel multi-réseaux planifié et pré-approuvé`,
          `Création de formats courts percutants adaptés aux algorithmes actuels`,
          `Animation quotidienne des commentaires et messageries privées`,
          `Veille des tendances émergentes et réactivité instantanée (Newsjacking)`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Définition des Piliers de Contenu & Charte de Ton de Voix (${s})`,
            deliverable: `Guide stratégique social media et calendrier des 30 premiers jours`,
            format: `Document de stratégie social media & tableau Notion`,
            estimated_hours: 20,
            trade_rationale: `Structuration d'une ligne éditoriale cohérente et reconnaissable.`
          },
          {
            task_name: `Production d'un Pack de 20 Publications Visuelles & Vidéos Courtes`,
            deliverable: `Contenus finalisés avec accroches, visuels captivants et descriptions engageantes`,
            format: `Dossier d'actifs prêts pour diffusion (Canva/MP4/PNG)`,
            estimated_hours: 28,
            trade_rationale: `Alimentation régulière des comptes pour maximiser la portée organique.`
          },
          {
            task_name: `Animation Quotidienne & Analyse Mensuelle de l'Engagement`,
            deliverable: `Rapport de croissance de la communauté, taux d'interaction et leads générés`,
            format: `Bilan statistique mensuel d'impact social`,
            estimated_hours: 16,
            trade_rationale: `Mesure de l'impact direct sur la notoriété et la confiance envers ${c}.`
          }
        ],
        visualVibe: 'Visuels colorés percutants, typographie géante expressive, rythme visuel soutenu',
        innovationScore: 92,
        feasibilityScore: 96,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Dispositif d'Activation TikTok/Reels & Vidéos Verticales de ${c}`,
        tagline: (s, c, sec) => `Tournage et montage de formats courts verticaux ultra-rythmés par ${s}`,
        category: 'Production Vidéo Sociale & Formats Courts',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Utilise le pouvoir immersif de la vidéo smartphone pour humaniser et surmonter "${p}".`,
        solvesProblem: (p, c) => `Capte l'attention des audiences jeunes et actives pour faire connaître ${c}.`,
        supportsMission: (m, c) => `Démultiplie l'adoption virale requise pour dynamiser "${m}".`,
        features: (s, c) => [
          `Tournage au format vertical 9:16 natif pour mobile avec éclairage professionnel`,
          `Accroches (Hooks) dans les 3 premières secondes pour éviter le zapping`,
          `Sous-titres dynamiques synchronisés animés et effets sonores engageants`,
          `Tests de déclinaisons multiples pour maximiser les chances d'effet viral`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Scénarisation des Concepts Vidéos & Écriture des Hooks (${s})`,
            deliverable: `Dossier de 10 scripts courts avec découpage visuel et répliques percutantes`,
            format: `Scripts de tournage formatés`,
            estimated_hours: 16,
            trade_rationale: `Garantie que chaque vidéo délivre un message mémorable en moins de 45 secondes.`
          },
          {
            task_name: `Tournage & Captation sur Site / Atelier de ${c}`,
            deliverable: `Rushes haute définition filmés avec équipement mobile professionnel`,
            format: `Fichiers sources 4K 60fps ProRes/MP4`,
            estimated_hours: 22,
            trade_rationale: `Mise en lumière des coulisses et de l'authenticité de l'équipe.`
          },
          {
            task_name: `Montage Rythmé, Sound Design & Sous-Titrage Dynamique`,
            deliverable: `10 vidéos verticales finalisées prêtes pour publication immédiate`,
            format: `Packages vidéo optimisés TikTok/Instagram/Shorts`,
            estimated_hours: 24,
            trade_rationale: `Montage dynamique maintenant le taux de rétention au-dessus de 70%.`
          }
        ],
        visualVibe: 'Cadre vertical mobile net, transitions sonores percutantes, texte jaune fluo dynamique',
        innovationScore: 94,
        feasibilityScore: 95,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Programme d'Influence Ciblée & Campagnes Créateurs pour ${c}`,
        tagline: (s, c, sec) => `Sélection et coordination d'influenceurs légitimes par ${s} pour recommander ${c}`,
        category: 'Relations Influenceurs & Partenariats de Contenu',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Transfère la confiance établie par des personnalités reconnues pour vaincre les réticences face à "${p}".`,
        solvesProblem: (p, c) => `Confère une crédibilité immédiate auprès d'audiences ciblées face à "${p}".`,
        supportsMission: (m, c) => `Accélère la conquête de réputation pour mener à bien "${m}".`,
        features: (s, c) => [
          `Casting rigoureux d'influenceurs et micro-créateurs sans faux abonnés`,
          `Briefs créatifs laissant s'exprimer la sincérité du créateur`,
          `Contrats de cession de droits et suivi de conformité légale`,
          `Attribution par codes promotionnels et liens de parrainage dédiés`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Sourcing & Audit d'Authenticité des Créateurs Pertinents (${s})`,
            deliverable: `Sélection de 15 profils avec analyse des taux d'engagement réels`,
            format: `Dossier de casting d'influenceurs avec statistiques d'audience`,
            estimated_hours: 18,
            trade_rationale: `Élimination de tout risque d'audience artificielle.`
          },
          {
            task_name: `Rédaction des Briefs Créatifs & Négociation des Accords`,
            deliverable: `Contrats signés et fiches de directives éditoriales pour les créateurs`,
            format: `Contrats de collaboration & guides de marque créateurs`,
            estimated_hours: 20,
            trade_rationale: `Encadrement clair garantissant le respect de l'image de marque de ${c}.`
          },
          {
            task_name: `Supervision des Parutions & Bilan de Rentabilité de Campagne`,
            deliverable: `Rapport de couverture globale, interactions générées et chiffre d'affaires apporté`,
            format: `Bilan ROI de campagne d'influence`,
            estimated_hours: 14,
            trade_rationale: `Évaluation exacte du coût pour mille contacts et des conversions générées.`
          }
        ],
        visualVibe: 'Présentations authentiques, partages d’écrans et démonstrations sincères',
        innovationScore: 91,
        feasibilityScore: 96,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Cellule de Social Listening & Gestion de l'E-Réputation de ${c}`,
        tagline: (s, c, sec) => `Surveillance active des mentions et défense proactive de l'image de marque par ${s}`,
        category: 'Veille d’Opinion & Gestion de Réputation',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Détecte et désamorce les mécontentements en amont pour éviter les crises liées à "${p}".`,
        solvesProblem: (p, c) => `Transforme les avis négatifs en opportunités de réconciliation et protège la marque.`,
        supportsMission: (m, c) => `Préserve le capital confiance précieux nécessaire à "${m}".`,
        features: (s, c) => [
          `Outil de veille continue scannant le web, forums, avis clients et réseaux sociaux`,
          `Alertes immédiates en cas de pic de sentiment négatif ou rumeur naissante`,
          `Playbook de réponses empathiques et constructives aux critiques`,
          `Campagne active de collecte d'avis clients positifs vérifiés`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Configuration des Outils de Veille Multicanale & Mots-Clés (${s})`,
            deliverable: `Système d'écoute opérationnel couvrant la marque, ses dirigeants et ses concurrents`,
            format: `Plateforme de social listening configurée avec alertes temps réel`,
            estimated_hours: 16,
            trade_rationale: `Captation exhaustive de tout ce qui se dit sur ${c} sur le web.`
          },
          {
            task_name: `Élaboration du Protocole de Gestion de Crise & Réponses Types`,
            deliverable: `Guide de réponse validé avec matrice d'escalade en cas de polémique`,
            format: `Playbook de communication de crise PDF`,
            estimated_hours: 18,
            trade_rationale: `Suppression des hésitations et paniques lors d'un incident public.`
          },
          {
            task_name: `Mise en Place du Processus d'Amélioration de la Note Globale`,
            deliverable: `Système automatisé d'invitation des clients satisfaits à déposer leur avis`,
            format: `Workflows de collecte d'avis Trustpilot/Google`,
            estimated_hours: 14,
            trade_rationale: `Remontée rapide de la note moyenne au-dessus de 4.7/5.`
          }
        ],
        visualVibe: 'Tableaux de sentiment au vert, graphiques d’évolution de la note de marque',
        innovationScore: 90,
        feasibilityScore: 97,
        impactScore: 93
      },
      {
        titleTemplate: (s, c) => `Réseau d'Ambassadeurs Salariés (Employee Advocacy) de ${c}`,
        tagline: (s, c, sec) => `Mobilisation et formation des collaborateurs pour incarner la marque sur LinkedIn par ${s}`,
        category: 'Employee Advocacy & Marque Employeur',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p, m, c) => `Donne un visage humain authentique à ${c} à travers ses propres équipes pour résoudre "${p}".`,
        solvesProblem: (p, c) => `Multiplie la visibilité organique par 10 grâce aux profils personnels des salariés.`,
        supportsMission: (m, c) => `Crée une fierté interne et un pouvoir d'attraction irrésistible pour "${m}".`,
        features: (s, c) => [
          `Programme de formation des collaborateurs à la prise de parole sur LinkedIn`,
          `Bibliothèque de contenus et d'actualités prêts à être partagés en un clic`,
          `Gamification positive valorisant les employés les plus actifs`,
          `Bilan de visibilité consolidée apportée à l'entreprise`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Atelier de Formation & Optimisation des Profils Collaborateurs (${s})`,
            deliverable: `Session collective et audit individuel de 20 profils LinkedIn internes`,
            format: `Supports de formation & fiches d'optimisation de profil`,
            estimated_hours: 18,
            trade_rationale: `Rassurance des équipes et harmonisation visuelle de leurs bannières.`
          },
          {
            task_name: `Création du Hub Interne de Contenus Partageables`,
            deliverable: `Espace partagé avec 30 modèles de posts, visuels d'entreprise et chiffres clés`,
            format: `Espace Notion/Slack d'animation d'advocacy`,
            estimated_hours: 20,
            trade_rationale: `Suppression du syndrome de la page blanche pour les salariés.`
          },
          {
            task_name: `Animation Mensuelle & Classement de Visibilité Interne`,
            deliverable: `Tableau de bord de portée cumulée et valorisation des meilleurs ambassadeurs`,
            format: `Bilan d'impact Earned Media Value (EMV)`,
            estimated_hours: 12,
            trade_rationale: `Maintien de la motivation et de l'émulation collective sur la durée.`
          }
        ],
        visualVibe: 'Photos d’équipes authentiques, bannières harmonisées, enthousiasme partagé',
        innovationScore: 91,
        feasibilityScore: 97,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Communauté Privée Exclusive & Hub d'Entraide de ${c}`,
        tagline: (s, c, sec) => `Création et animation d'un espace privilégié (Discord/Slack) par ${s} pour les clients fidèles`,
        category: 'Animation de Communauté Privée',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Fédère les utilisateurs dans un lieu d'échange dédié pour résoudre collaborativement "${p}".`,
        solvesProblem: (p, c) => `Transforme les clients passifs en co-créateurs engagés pour éliminer le point mort de "${p}".`,
        supportsMission: (m, c) => `Crée un avantage concurrentiel inexpugnable pour soutenir "${m}".`,
        features: (s, c) => [
          `Espace communautaire privé sécurisé avec salons thématiques organisés`,
          `Événements exclusifs réservés aux membres (Webinaires, Q&A avec la direction)`,
          `Système d'entraide entre pairs déchargeant le service client`,
          `Rôles et badges honorifiques récompensant l'implication`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Architecture & Paramétrage de la Plateforme Communautaire (${s})`,
            deliverable: `Serveur Discord ou Slack professionnel structuré avec robots d'accueil`,
            format: `Plateforme configurée & rôles automatisés`,
            estimated_hours: 18,
            trade_rationale: `Création d'un environnement accueillant et intuitif dès les premières secondes.`
          },
          {
            task_name: `Rédaction de la Charte de la Communauté & Rituels d'Animation`,
            deliverable: `Planning hebdomadaire d'échanges, questions ouvertes et défis interactifs`,
            format: `Charte de vie communautaire & calendrier d'animation`,
            estimated_hours: 16,
            trade_rationale: `Susciter des conversations régulières sans présence étouffante de la marque.`
          },
          {
            task_name: `Animation des 60 Premiers Jours & Modération Active`,
            deliverable: `Accueil personnalisé des 200 premiers membres et synthèse des idées suggérées`,
            format: `Rapport d'activité communautaire & idées de co-création`,
            estimated_hours: 24,
            trade_rationale: `Lancement de la dynamique d'auto-animation par les membres eux-mêmes.`
          }
        ],
        visualVibe: 'Espace communautaire sombre élégant, émojis sur-mesure, ambiance club exclusif',
        innovationScore: 92,
        feasibilityScore: 96,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Événement Live Interactif & Lancement de Produit Social pour ${c}`,
        tagline: (s, c, sec) => `Conception et animation d'un grand direct vidéo par ${s} pour créer un choc d'attention`,
        category: 'Événement Live & Lancement Viral',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Crée un rendez-vous direct incontournable pour focaliser l'attention et résoudre "${p}".`,
        solvesProblem: (p, c) => `Provoque un afflux massif de commandes et de notoriété en un court instant face à "${p}".`,
        supportsMission: (m, c) => `Marque les esprits et officialise le statut de leader pour "${m}".`,
        features: (s, c) => [
          `Scénarisation du direct avec démonstrations en direct et questions-réponses`,
          `Dispositif multi-caméras avec titrage professionnel et habillage en temps réel`,
          `Offre commerciale exclusive accessible uniquement durant le direct`,
          `Diffusion simultanée sur LinkedIn, YouTube, Instagram et TikTok`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Scénarisation & Conduite Technique du Live (${s})`,
            deliverable: `Conducteur chronométré minute par minute avec interventions et surprises`,
            format: `Conducteur de régie vidéo & fiches de prise de parole`,
            estimated_hours: 20,
            trade_rationale: `Garantie d'un rythme captivant évitant tout temps mort ou hésitation.`
          },
          {
            task_name: `Campagne de Pré-Inscription & Teasing Social Media`,
            deliverable: `Ensemble de publications et emails incitant à réserver sa place pour le live`,
            format: `Kit de communication de pré-lancement & page d'inscription`,
            estimated_hours: 18,
            trade_rationale: `Constitution d'une audience captive de plusieurs centaines de participants chauds.`
          },
          {
            task_name: `Régie en Direct & Recyclage Post-Événement en Extraits Courts`,
            deliverable: `Gestion technique du stream et découpage en 10 capsules vidéo réutilisables`,
            format: `Enregistrement master du live & 10 extraits percutants`,
            estimated_hours: 22,
            trade_rationale: `Prolongation de l'impact de l'événement durant les semaines suivantes.`
          }
        ],
        visualVibe: 'Studio d’enregistrement pro, éclairages d’ambiance soignés, compte à rebours dynamique',
        innovationScore: 93,
        feasibilityScore: 95,
        impactScore: 96
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: DATA & IA
  // =========================================================================
  private static getDataAiArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Moteur d'IA Décisionnelle & Modèles Prédictifs de ${c}`,
        tagline: (s, c, sec) => `Conception d'algorithmes de pointe et analyse prédictive par ${s} pour transformer le secteur ${sec}`,
        category: 'Intelligence Artificielle & Modélisation Prédictive',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Exploite la science des données pour anticiper les comportements et dénouer l'incertitude de "${p}".`,
        solvesProblem: (p, c) => `Prévoit les défaillances et tendances avec une précision mathématique pour anéantir "${p}".`,
        supportsMission: (m, c) => `Procure l'avantage technologique décisif indispensable à "${m}".`,
        features: (s, c) => [
          `Modèles d'apprentissage automatique supervisés et prédictifs validés`,
          `Pipelines d'ingestion et nettoyage automatisé des données en temps réel`,
          `API d'inférence sécurisée délivrant des scores en quelques millisecondes`,
          `Tableaux de bord d'explicabilité (SHAP/LIME) pour justifier chaque décision`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Exploration des Données & Ingénierie des Variables (Feature Engineering) (${s})`,
            deliverable: `Notebooks d'analyse statistique et jeu de données d'entraînement enrichi`,
            format: `Scripts Python / Pandas & rapports de corrélations`,
            estimated_hours: 26,
            trade_rationale: `Extraction des signaux faibles prédictifs au sein des historiques de données.`
          },
          {
            task_name: `Entraînement, Validation Croisée & Optimisation du Modèle Algorithmique`,
            deliverable: `Modèle d'IA atteignant un score de précision supérieur à 92%`,
            format: `Modèle sérialisé (ONNX/Pickle) & matrice de confusion`,
            estimated_hours: 34,
            trade_rationale: `Élimination du surapprentissage pour garantir une robustesse sur données réelles.`
          },
          {
            task_name: `Déploiement du Service d'Inférence MLOps en Production`,
            deliverable: `Microservice conteneurisé Docker avec surveillance continue de dérive`,
            format: `API REST d'inférence & dashboard de métriques MLflow`,
            estimated_hours: 20,
            trade_rationale: `Intégration directe dans les flux quotidiens des équipes de ${c}.`
          }
        ],
        visualVibe: 'Graphiques de dispersion mathématiques nets, matrices de corrélation cobalt et or',
        innovationScore: 97,
        feasibilityScore: 93,
        impactScore: 98
      },
      {
        titleTemplate: (s, c) => `Assistant Intelligent RAG & Base de Connaissances de ${c}`,
        tagline: (s, c, sec) => `Déploiement d'une IA générative spécialisée connectée aux documents confidentiels de ${c} par ${s}`,
        category: 'IA Générative & Recherche Sémantique RAG',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Connecte des modèles de langage à la mémoire interne pour débloquer l'accès aux savoirs sur "${p}".`,
        solvesProblem: (p, c) => `Permet d'interroger instantanément l'ensemble de la documentation pour régler "${p}".`,
        supportsMission: (m, c) => `Multiplie la productivité de l'ensemble des collaborateurs pour accélérer "${m}".`,
        features: (s, c) => [
          `Indexation vectorielle de milliers de documents (PDF, contrats, bases SQL)`,
          `Génération de réponses fiabilisées sans hallucinations avec citations des sources`,
          `Cloisonnement strict des accès selon les habilitations des salariés`,
          `Interface conversationnelle web et intégration dans Slack / Teams`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Découpage Sémantique (Chunking) & Vectorisation des Connaissances (${s})`,
            deliverable: `Base vectorielle opérationnelle (Qdrant/Pinecone) avec embeddings haute densité`,
            format: `Pipeline d'ingestion de documents & base vectorielle peuplée`,
            estimated_hours: 24,
            trade_rationale: `Préservation du contexte exact de chaque procédure interne de ${c}.`
          },
          {
            task_name: `Développement de l'Agent RAG avec Reranking & Filtrage Anti-Hallucination`,
            deliverable: `Moteur de recherche sémantique combiné au LLM avec vérification des faits`,
            format: `Code source Python (LangChain/LlamaIndex) & tests de fidélité`,
            estimated_hours: 30,
            trade_rationale: `Garantie que chaque affirmation de l'IA renvoie vers une page précise du dossier source.`
          },
          {
            task_name: `Déploiement de l'Interface de Chat Interne & Contrôle des Droits`,
            deliverable: `Application web sécurisée SSO avec isolation des données sensibles`,
            format: `Interface utilisateur déployée & documentation de sécurité`,
            estimated_hours: 18,
            trade_rationale: `Mise en service fluide sans risque de fuite de données entre départements.`
          }
        ],
        visualVibe: 'Interface de chat sombre épurée, références de sources en bulles interactives',
        innovationScore: 96,
        feasibilityScore: 94,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Audit de Gouvernance des Données & Schéma Directeur Data de ${c}`,
        tagline: (s, c, sec) => `Cartographie des flux, conformité légale et valorisation du patrimoine de données par ${s}`,
        category: 'Gouvernance des Données & Conseil Stratégique',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Ordonne et assainit le patrimoine informationnel pour neutraliser les risques de "${p}".`,
        solvesProblem: (p, c) => `Fait émerger une source unique de vérité éradiquant les divergences de "${p}".`,
        supportsMission: (m, c) => `Pose les fondations solides indispensables pour piloter "${m}".`,
        features: (s, c) => [
          `Dictionnaire de données unifié harmonisant les définitions entre services`,
          `Cartographie du lignage des données (Data Lineage) de la collecte à la décision`,
          `Audit de conformité réglementaire (RGPD, IA Act, exigences sectorielles)`,
          `Plan de monétisation et valorisation des données inexploitées`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Cartographie Exhaustive des Flux d'Information & Systèmes (${s})`,
            deliverable: `Schéma global du lignage des données et inventaire des tables critiques`,
            format: `Cartographie d'architecture data & registre des flux`,
            estimated_hours: 22,
            trade_rationale: `Visibilité complète sur les points de fragilité et d'incohérence.`
          },
          {
            task_name: `Élaboration du Dictionnaire Métier & Politiques de Qualité`,
            deliverable: `Glossaire partagé définissant 100% des KPI stratégiques sans ambiguïté`,
            format: `Catalogue de données d'entreprise documenté`,
            estimated_hours: 20,
            trade_rationale: `Alignement de toutes les équipes sur les mêmes métriques officielles.`
          },
          {
            task_name: `Présentation du Schéma Directeur Data au Comité de Direction`,
            deliverable: `Feuille de route stratégique à 3 ans et plan de valorisation économique`,
            format: `Dossier stratégique exécutif PDF & plan d'action`,
            estimated_hours: 14,
            trade_rationale: `Fixation d'un cap clair transformant la donnée en actif financier tangible.`
          }
        ],
        visualVibe: 'Arborescences de données soignées, schémas de lignage vectoriels bleus et platine',
        innovationScore: 91,
        feasibilityScore: 98,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Data Lakehouse Centralisé & Pipelines ETL Haute Fréquence de ${c}`,
        tagline: (s, c, sec) => `Infrastructure d'ingestion massive et structuration des entrepôts de données par ${s}`,
        category: 'Ingénierie des Données & Data Lakehouse',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Construit les autoroutes de l'information pour alimenter en continu la résolution de "${p}".`,
        solvesProblem: (p, c) => `Supprime les délais de rafraîchissement des données qui paralysent "${p}".`,
        supportsMission: (m, c) => `Dote ${c} d'un socle technique capable d'absorber la croissance de "${m}".`,
        features: (s, c) => [
          `Pipelines de données automatisés (dbt / Airflow / Spark) auto-réparateurs`,
          `Entrepôt de données moderne (BigQuery / Snowflake) partitionné et optimisé`,
          `Contrôles de qualité automatisés rejetant instantanément les anomalies de données`,
          `Accès sécurisé en lecture pour les analystes sans impacter la production`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception de la Modélisation Dimensionnelle en Étoile (${s})`,
            deliverable: `Schémas des tables de faits et dimensions adaptés aux besoins analytiques`,
            format: `Diagrammes relationnels & scripts de création DDL`,
            estimated_hours: 20,
            trade_rationale: `Optimisation des temps de requête pour des analyses quasi-instantanées.`
          },
          {
            task_name: `Développement des Pipelines d'Ingestion & Transformations dbt`,
            deliverable: `Flux ETL/ELT entièrement automatisés avec tests d'intégrité de schéma`,
            format: `Code source dbt / SQL & DAGs d'orchestration`,
            estimated_hours: 32,
            trade_rationale: `Fiabilisation totale de l'alimentation quotidienne des données.`
          },
          {
            task_name: `Tuning des Coûts de Requêtage & Optimisation du Partitionnement`,
            deliverable: `Division par 3 des coûts de calcul cloud et temps de réponse < 2s`,
            format: `Rapport de performance de requêtage & monitoring`,
            estimated_hours: 14,
            trade_rationale: `Maîtrise absolue du budget d'infrastructure cloud analytique.`
          }
        ],
        visualVibe: 'Topologie de flux de données interconnectée, design sombre de terminal',
        innovationScore: 93,
        feasibilityScore: 96,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Tableau de Bord Exécutif & Cockpit de Pilotage Visuel de ${c}`,
        tagline: (s, c, sec) => `Conception de tableaux de bord en temps réel par ${s} pour éclairer la prise de décision`,
        category: 'Business Intelligence & Data Visualisation',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Traduit des millions de lignes de données brutes en indicateurs visuels limpides pour régler "${p}".`,
        solvesProblem: (p, c) => `Donne aux dirigeants la visibilité instantanée sur les leviers d'action face à "${p}".`,
        supportsMission: (m, c) => `Permet un pilotage chirurgical de la stratégie pour concrétiser "${m}".`,
        features: (s, c) => [
          `Cockpit visuel interactif (Power BI / Looker / Tableau) mis à jour en direct`,
          `Alertes visuelles automatiques lorsque les KPI dévient des objectifs fixés`,
          `Filtres croisés dynamiques par région, produit, équipe et période temporelle`,
          `Version mobile optimisée pour consultation rapide par les dirigeants`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Cadrage des Indicateurs Stratégiques avec la Direction (${s})`,
            deliverable: `Matrice des 10 KPI clés indispensables et formules de calcul associées`,
            format: `Cahier des charges décisionnel validé`,
            estimated_hours: 16,
            trade_rationale: `Sélection impitoyable des métriques qui font réellement bouger l'aiguille financière.`
          },
          {
            task_name: `Conception Graphique & Développement du Tableau de Bord Interactif`,
            deliverable: `Dashboard ergonomique haute lisibilité avec requêtes SQL sous-jacentes optimisées`,
            format: `Fichier de rapport Power BI / Looker Studio déployé`,
            estimated_hours: 28,
            trade_rationale: `Clarté visuelle immédiate permettant de comprendre l'état de santé en 10 secondes.`
          },
          {
            task_name: `Automatisation des Alertes & Formation des Équipes de Pilotage`,
            deliverable: `Envoi d'un digest matinal hebdomadaire et prise en main des filtres`,
            format: `Sessions de formation enregistrées & documentation utilisateur`,
            estimated_hours: 12,
            trade_rationale: `Adoption quotidienne garantie par l'ensemble des décideurs.`
          }
        ],
        visualVibe: 'Jauges précises, palettes chromatiques sémantiques, contrastes soignés',
        innovationScore: 91,
        feasibilityScore: 98,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Suite de Prompts d'Ingénierie Avancée & Automatisation IA pour ${c}`,
        tagline: (s, c, sec) => `Conception de chaînes d'invites complexes et agents autonomes par ${s} pour le secteur ${sec}`,
        category: 'Prompt Engineering & Agents Autonomes',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Dompte les modèles de langage génératifs pour automatiser les tâches cognitives lourdes de "${p}".`,
        solvesProblem: (p, c) => `Multiplie par dix la vitesse de traitement des dossiers complexes de "${p}".`,
        supportsMission: (m, c) => `Augmente drastiquement la capacité d'exécution nécessaire pour mener "${m}".`,
        features: (s, c) => [
          `Bibliothèque de métaprompts structurés avec sorties JSON rigoureusement typées`,
          `Décomposition par chaîne de pensée (Chain-of-Thought) éliminant les erreurs`,
          `Intégration d'outils et appels de fonctions (Function Calling) par l'agent IA`,
          `Réduction de 50% de la consommation de tokens pour minimiser les coûts d'API`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Cartographie des Tâches Répétitives à Fort Volume Cognitive (${s})`,
            deliverable: `Inventaire des 5 processus métiers les plus chronophages à automatiser`,
            format: `Spécifications fonctionnelles d'automatisation IA`,
            estimated_hours: 16,
            trade_rationale: `Ciblage des goulots d'étranglement textuels ou d'analyse où l'IA excelle.`
          },
          {
            task_name: `Conception, Affinage & Benchmark des Prompts Métiers`,
            deliverable: `Jeux de prompts modulaires testés sur 200 cas extrêmes avec 99% de conformité`,
            format: `Bibliothèque de prompts versionnée YAML/JSON`,
            estimated_hours: 26,
            trade_rationale: `Stabilité déterministe des réponses quel que soit le cas d'usage soumis.`
          },
          {
            task_name: `Intégration dans les Flux de Travail Internes (Zapier / Webhooks / API)`,
            deliverable: `Agents IA opérationnels traitant automatiquement les dossiers entrants`,
            format: `Workflows connectés en production & monitoring d'exécution`,
            estimated_hours: 18,
            trade_rationale: `Gain immédiat de centaines d'heures de travail par mois pour les équipes.`
          }
        ],
        visualVibe: 'Structures de code JSON nettes, arborescences de pensée pas-à-pas, élégance',
        innovationScore: 95,
        feasibilityScore: 96,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Programme d'Acculturation & Formation à l'IA Générative de ${c}`,
        tagline: (s, c, sec) => `Montée en compétences pratique de toutes les équipes par ${s} pour adopter l'IA au quotidien`,
        category: 'Formation IA & Transformation des Compétences',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Démystifie et arme les collaborateurs avec les outils IA pour dissoudre la peur de "${p}".`,
        solvesProblem: (p, c) => `Donne à chacun la capacité de résoudre ses propres blocages de "${p}".`,
        supportsMission: (m, c) => `Mobilise l'intelligence collective augmentée pour surpasser les objectifs de "${m}".`,
        features: (s, c) => [
          `Ateliers pratiques immersifs sur cas réels de l'entreprise`,
          `Guide des bonnes pratiques de sécurité et confidentialité des données sensibles`,
          `Boîte à outils des meilleurs modèles selon chaque métier (rédaction, code, data, image)`,
          `Suivi individuel et certification des compétences acquises`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Diagnostic des Usages & Risques Liés au Shadow AI au Sein de ${c}`,
            deliverable: `Cartographie des pratiques actuelles et charte d'utilisation responsable de l'IA`,
            format: `Charte éthique et sécuritaire de l'IA en entreprise`,
            estimated_hours: 14,
            trade_rationale: `Protection immédiate contre les fuites accidentelles de données confidentielles.`
          },
          {
            task_name: `Animation de 4 Ateliers Pratiques Métier (Marketing, Ventes, Opérations)`,
            deliverable: `Formation interactive de 40 collaborateurs avec création de leurs premiers outils IA`,
            format: `Supports de formation vidéo, fiches mémos & enregistrements`,
            estimated_hours: 24,
            trade_rationale: `Prise en main immédiate générant un gain de temps dès le lendemain de l'atelier.`
          },
          {
            task_name: `Mesure de l'Adoption & Détection des Nouveaux Cas d'Usage`,
            deliverable: `Bilan d'impact post-formation et boîte à idées d'innovations internes`,
            format: `Rapport de montée en maturité IA & recommandations`,
            estimated_hours: 12,
            trade_rationale: `Pérennisation de la dynamique d'innovation au sein de l'organisation.`
          }
        ],
        visualVibe: 'Supports pédagogiques ultra-visuels, cas concrets percutants, énergie positive',
        innovationScore: 90,
        feasibilityScore: 99,
        impactScore: 93
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: GESTION DE PROJET & PRODUIT (PRODUCT MANAGEMENT)
  // =========================================================================
  private static getProductProjectArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Feuille de Route Produit & Cadrage Stratégique par ${s}`,
        tagline: (s, c, sec) => `Alignement vision, priorisation par la valeur et pilotage des releases par ${s} pour ${c}`,
        category: 'Product Strategy & Roadmap de Précision',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Clarifie le cap et tranche les priorités pour débloquer l'inertie causée par "${p}".`,
        solvesProblem: (p, c) => `Met fin à l'éparpillement des équipes et concentre l'énergie sur la résolution de "${p}".`,
        supportsMission: (m, c) => `Insuffle la discipline d'exécution indispensable pour concrétiser "${m}".`,
        features: (s, c) => [
          `Feuille de route produit partagée sur 12 mois rythmée par objectifs d'impact`,
          `Grille de priorisation scientifique (RICE / MoSCoW) éliminant l'arbitraire`,
          `Dossiers de spécifications produit (PRD) exhaustifs prêts pour les développeurs`,
          `Revues trimestrielles d'impact mesurant l'atteinte des résultats réels`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Diagnostic du Portefeuille de Fonctionnalités & Tri du Backlog (${s})`,
            deliverable: `Nettoyage complet du backlog et réévaluation selon la valeur business réelle`,
            format: `Backlog rationalisé dans Linear/Jira & rapport de cadrage`,
            estimated_hours: 20,
            trade_rationale: `Suppression immédiate des fonctionnalités fantômes qui consommaient du temps sans ROI.`
          },
          {
            task_name: `Élaboration de la Feuille de Route Stratégique Orientée Résultats (Outcomes)`,
            deliverable: `Roadmap visuelle claire alignant développeurs, designers et direction`,
            format: `Roadmap interactive partagée & présentation exécutive`,
            estimated_hours: 24,
            trade_rationale: `Définition d'un cap limpide permettant à chacun de savoir ce qu'il livre et pourquoi.`
          },
          {
            task_name: `Rédaction des Spécifications Détaillées du Prochain Jalon Majeur`,
            deliverable: `Product Requirement Document (PRD) complet avec critères d'acceptation stricts`,
            format: `Dossier PRD documenté & maquettes de flux associées`,
            estimated_hours: 18,
            trade_rationale: `Suppression de toute ambiguïté pour une mise en production sans allers-retours.`
          }
        ],
        visualVibe: 'Frises chronologiques nettes, matrices de priorisation aux couleurs statutaires',
        innovationScore: 92,
        feasibilityScore: 98,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Backlog Produit & Machine à Sprints Agiles de ${c}`,
        tagline: (s, c, sec) => `Traduction de la vision en User Stories chirurgicales par ${s} pour livrer chaque semaine`,
        category: 'Product Ownership & Cadence Agile',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Découpe les chantiers complexes en livrables hebdomadaires pour écraser le retard de "${p}".`,
        solvesProblem: (p, c) => `Garantit un rythme de livraison fluide et prévisible mettant fin aux retards de "${p}".`,
        supportsMission: (m, c) => `Fournit le rythme soutenu d'innovations requis pour distancer les rivaux sur "${m}".`,
        features: (s, c) => [
          `Backlog organisé en User Stories détaillées avec exemples concrets (Gherkin)`,
          `Rituels agiles rythmés (Daily, Sprint Planning, Review, Rétrospective)`,
          `Définition of Done (DoD) stricte interdisant la livraison de code bâclé`,
          `Tableau de bord de vélocité et prédictibilité de l'équipe d'ingénierie`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Rédaction des User Stories & Critères d'Acceptation du Sprint (${s})`,
            deliverable: `Pack de 15 User Stories parfaitement documentées prêtes à développer`,
            format: `Tickets Jira / Linear rédigés avec critères Gherkin`,
            estimated_hours: 22,
            trade_rationale: `Les développeurs savent exactement quoi coder sans avoir besoin de demander des précisions.`
          },
          {
            task_name: `Facilitation des Rituels de Sprint & Levée des Blocages Quotidiens`,
            deliverable: `Animation des cérémonies agiles et résolution immédiate des imprévus`,
            format: `Comptes-rendus d'ateliers & levée des obstacles d'équipe`,
            estimated_hours: 24,
            trade_rationale: `Maintien d'un niveau d'énergie élevé et élimination de toute friction technique.`
          },
          {
            task_name: `Recette Fonctionnelle & Validation des Démonstrations de Fin de Sprint`,
            deliverable: `Séance de démonstration client et validation des livrables conformes`,
            format: `Rapport de clôture de sprint & notes de version (Release Notes)`,
            estimated_hours: 16,
            trade_rationale: `Certification que chaque incrément logiciel apporte une valeur réelle utilisable.`
          }
        ],
        visualVibe: 'Colonnes Kanban ordonnées, badges de statut clairs, vélocité en hausse continue',
        innovationScore: 90,
        feasibilityScore: 98,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Dispositif Physique de Management Visuel & Obeya Room pour ${c}`,
        tagline: (s, c, sec) => `Espace physique de pilotage de projet et synchronisation visuelle mis en place par ${s}`,
        category: 'Management Visuel & Espace Obeya',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Rend les flux de travail physiquement visibles pour briser les silos responsables de "${p}".`,
        solvesProblem: (p, c) => `Permet à toute l'équipe de voir en un clin d'œil les blocages de "${p}" lors des standups.`,
        supportsMission: (m, c) => `Renforce la cohésion physique et la concentration vers l'objectif de "${m}".`,
        features: (s, c) => [
          `Mur de management visuel modulaire en panneaux magnétiques repositionnables`,
          `Cartographie visuelle de la chaîne de valeur (Value Stream Mapping) affichée`,
          `Indicateurs clés matérialisés par codes couleur d'urgence physique immédiats`,
          `Espace rituel favorisant les réunions debout courtes et dynamiques`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception Spatiale & Implantation du Mur Visuel Obeya (${s})`,
            deliverable: `Plans d'agencement de l'espace de pilotage et fourniture des panneaux magnétiques`,
            format: `Espace Obeya opérationnel & charte visuelle d'affichage`,
            estimated_hours: 18,
            trade_rationale: `Création d'un lieu central où tous les décideurs se réunissent 15 minutes par jour.`
          },
          {
            task_name: `Cartographie Physique des Dépendances & Chaîne de Valeur`,
            deliverable: `Visualisation complète des flux de travail réels de ${c} affichée au mur`,
            format: `Value Stream Map affichée et annotée collectivement`,
            estimated_hours: 20,
            trade_rationale: `Prise de conscience collective immédiate des gaspillages de temps.`
          },
          {
            task_name: `Formation des Équipes à la Conduite des Standups Visuels`,
            deliverable: `Animation des 5 premières réunions et transmission des règles d'animation`,
            format: `Guide pratique de réunion debout d'Obeya`,
            estimated_hours: 12,
            trade_rationale: `Autonomie totale des équipes pour animer leurs points quotidiens en 15 minutes chrono.`
          }
        ],
        visualVibe: 'Panneaux magnétiques modulaires mats, post-its géants ordonnés, rigueur japonaise Lean',
        innovationScore: 89,
        feasibilityScore: 97,
        impactScore: 92
      },
      {
        titleTemplate: (s, c) => `Audit de Maturité Agile & Optimisation des Processus Produit de ${c}`,
        tagline: (s, c, sec) => `Diagnostic des blocages d'organisation et coaching de transformation par ${s}`,
        category: 'Coaching Agile & Transformation Opérationnelle',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Repense les flux de collaboration pour guérir les lenteurs organisationnelles de "${p}".`,
        solvesProblem: (p, c) => `Supprime les réunions inutiles et redonne du pouvoir d'agir face à "${p}".`,
        supportsMission: (m, c) => `Fluidifie toute la chaîne de valeur requise pour soutenir "${m}".`,
        features: (s, c) => [
          `Audit 360° des processus actuels auprès des développeurs, chefs de projet et direction`,
          `Identification des gaspillages Lean (temps d'attente, retouches, sur-spécifications)`,
          `Plan de transition agile progressif sans rupture brutale d'activité`,
          `Coaching individuel des managers pour adopter une posture de servant-leadership`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Entretiens de Diagnostic Organisationnel & Analyse des Frictions (${s})`,
            deliverable: `Rapport de maturité agile avec mise en lumière des goulets d'étranglement`,
            format: `Dossier d'audit d'organisation agile PDF`,
            estimated_hours: 22,
            trade_rationale: `Compréhension humaine et objective des frustrations ressenties sur le terrain.`
          },
          {
            task_name: `Co-Conception du Nouveau Cadre Opérationnel d'Entreprise`,
            deliverable: `Manuel des nouveaux rituels, rôles clarifiés et règles de livraison allégées`,
            format: `Playbook d'organisation interne partagé`,
            estimated_hours: 22,
            trade_rationale: `Adhésion massive grâce à la participation des équipes à la création de leurs règles.`
          },
          {
            task_name: `Accompagnement & Rétrospectives de Suivi de Transformation`,
            deliverable: `Animation des premiers cycles et ajustements continus selon les retours`,
            format: `Rapports de rétrospective et indicateurs de sérénité d'équipe`,
            estimated_hours: 16,
            trade_rationale: `Ancrage durable des nouvelles habitudes sans retour aux anciens travers.`
          }
        ],
        visualVibe: 'Schémas d’interaction simples et bienveillants, plans d’action partagés',
        innovationScore: 90,
        feasibilityScore: 98,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Pôle Product Operations (ProdOps) & Centralisation des Outils de ${c}`,
        tagline: (s, c, sec) => `Rationalisation de la stack produit et automatisation des retours utilisateurs par ${s}`,
        category: 'Product Operations & Efficacité Systémique',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Harmonise et automatise les flux d'informations produit pour libérer les PMs face à "${p}".`,
        solvesProblem: (p, c) => `Évite la dispersion des données clients et accélère les prises de décision sur "${p}".`,
        supportsMission: (m, c) => `Permet de passer à l'échelle sans multiplier les coûts de gestion pour "${m}".`,
        features: (s, c) => [
          `Connecteurs automatisés synchronisant les retours clients (Zendesk, Gong, Typeform)`,
          `Stack d'outils produit unifiée et interconnectée (Figma, Jira, Notion, Amplitude)`,
          `Tableaux de bord d'efficacité opérationnelle et temps de cycle par fonctionnalité`,
          `Gouvernance des licences logicielles réduisant les coûts d'abonnements superflus`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Cartographie & Nettoyage de la Stack d'Outils Produit (${s})`,
            deliverable: `Schéma d'intégration des logiciels et élimination des outils redondants`,
            format: `Cartographie des outils & plan d'optimisation budgétaire`,
            estimated_hours: 18,
            trade_rationale: `Économies immédiates et suppression des doubles saisies manuelles.`
          },
          {
            task_name: `Automatisation du Pipeline de Centralisation des Retours Clients`,
            deliverable: `Workflow automatisé catégorisant les demandes d'utilisateurs par fonctionnalité`,
            format: `Pipelines Make/Zapier connectés au backlog produit`,
            estimated_hours: 24,
            trade_rationale: `Chaque Product Manager voit en direct les requêtes les plus pressantes des clients.`
          },
          {
            task_name: `Mise en Place des Indicateurs de Vélocité & Temps de Cycle`,
            deliverable: `Tableau de bord de suivi du délai de l'idée jusqu'à la mise en production`,
            format: `Dashboard de métriques opérationnelles ProdOps`,
            estimated_hours: 16,
            trade_rationale: `Mesure continue des gains de rapidité apportés aux cycles de développement.`
          }
        ],
        visualVibe: 'Diagrammes de flux d’outils clairs, automatisations fluides et documentées',
        innovationScore: 92,
        feasibilityScore: 97,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Coordination de Train Agile (Release Train) & PI Planning pour ${c}`,
        tagline: (s, c, sec) => `Synchronisation à l'échelle de 50+ ingénieurs sur les mêmes objectifs par ${s}`,
        category: 'Agilité à l’Échelle (SAFe / RTE)',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Orchestre les multiples équipes en cadence pour briser les dépendances bloquantes de "${p}".`,
        solvesProblem: (p, c) => `Élimine les goulots d'étranglement inter-équipes qui retardent les livraisons de "${p}".`,
        supportsMission: (m, c) => `Permet l'exécution industrielle de grands programmes complexes pour "${m}".`,
        features: (s, c) => [
          `Animation des événements trimestriels de PI Planning synchronisant toutes les équipes`,
          `Matrice de résolution des dépendances et gestion des risques de programme (ROAM)`,
          `Alignement stratégique entre la direction d'entreprise et l'ensemble des développeurs`,
          `Mesure de la valeur métier effectivement livrée à chaque train de release`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Préparation & Cartographie des Dépendances Multi-Équipes (${s})`,
            deliverable: `Tableau des dépendances croisées et identification des chemins critiques`,
            format: `Matrice de dépendances de programme & pré-cadrage`,
            estimated_hours: 22,
            trade_rationale: `Anticipation des blocages techniques avant même le début du trimestre.`
          },
          {
            task_name: `Facilitation du Grand Événement PI Planning (2 Jours de Synchronisation)`,
            deliverable: `Animation des plénières, levée des conflits de priorités et engagement collectif`,
            format: `Plan de Program Increment (PI) validé avec engagement d'équipe`,
            estimated_hours: 28,
            trade_rationale: `Création d'un consensus et d'une clarté totale pour les 3 prochains mois de travail.`
          },
          {
            task_name: `Pilotage de l'Exécution du Train & Résolution des Risques Émergents`,
            deliverable: `Synchronisations hebdomadaires et tableau de bord d'avancement du programme`,
            format: `Rapports de suivi de train & bilans d'objectifs trimestriels`,
            estimated_hours: 18,
            trade_rationale: `Maintien de la cadence et de la cohésion jusqu'à la livraison finale.`
          }
        ],
        visualVibe: 'Tableaux géants de dépendances aux fils rouges résolus, énergie de grande salle',
        innovationScore: 93,
        feasibilityScore: 95,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Dossier de Due Diligence Produit & Audit Pré-Levée de Fonds de ${c}`,
        tagline: (s, c, sec) => `Évaluation rigoureuse de la valeur de l'actif produit et de sa scalabilité par ${s}`,
        category: 'Due Diligence & Audit d’Investissement Produit',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Certifie la robustesse et la scalabilité du produit pour rassurer investisseurs face à "${p}".`,
        solvesProblem: (p, c) => `Lève tous les doutes sur la viabilité technique et opérationnelle liée à "${p}".`,
        supportsMission: (m, c) => `Sécurise les capitaux et partenariats indispensables au déploiement de "${m}".`,
        features: (s, c) => [
          `Audit approfondi de la maturité produit, de la rétention et de la feuille de route`,
          `Analyse de la dette technique et des risques de scalabilité future`,
          `Benchmarking concurrentiel rigoureux face aux standards mondiaux`,
          `Synthèse exécutive valorisable directement auprès des fonds d'investissement`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit Métrique Produit & Analyse des Cohortes de Rétention (${s})`,
            deliverable: `Rapport détaillé sur le Product-Market Fit et l'engagement utilisateur réel`,
            format: `Dossier d'analyse de cohortes & métriques clés (LTV, Churn, NPS)`,
            estimated_hours: 20,
            trade_rationale: `Preuve chiffrée de la pérennité de l'attachement des clients au produit.`
          },
          {
            task_name: `Revue Critique de la Feuille de Route & Capacité d'Exécution de l'Équipe`,
            deliverable: `Évaluation de la faisabilité des engagements futurs et plan de recrutement`,
            format: `Matrice de maturité de roadmap & risques d'exécution`,
            estimated_hours: 18,
            trade_rationale: `Identification des besoins réels en ressources pour accompagner la croissance.`
          },
          {
            task_name: `Rédaction du Rapport Final de Due Diligence Produit`,
            deliverable: `Document de référence certifié pour investisseurs et banques partenaires`,
            format: `Rapport de Due Diligence Produit exécutif (PDF)`,
            estimated_hours: 16,
            trade_rationale: `Valorisation maximale de l'entreprise lors des négociations financières.`
          }
        ],
        visualVibe: 'Dossier d’investissement relié de prestige, graphiques financiers nets',
        innovationScore: 90,
        feasibilityScore: 98,
        impactScore: 95
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: CYBERSÉCURITÉ & RÉSEAUX
  // =========================================================================
  private static getCyberSecurityArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Bouclier de Cyberdéfense & Architecture Zero-Trust de ${c}`,
        tagline: (s, c, sec) => `Audit approfondi, cloisonnement des réseaux et politique Zero-Trust par ${s} pour ${sec}`,
        category: 'Cybersécurité & Architecture Zero-Trust',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Met en place une défense impénétrable pour éradiquer les vulnérabilités de "${p}".`,
        solvesProblem: (p, c) => `Bloque toute tentative d'intrusion ou rançongiciel pour anéantir le risque de "${p}".`,
        supportsMission: (m, c) => `Assure la souveraineté et la protection des secrets industriels de "${m}".`,
        features: (s, c) => [
          `Authentification multi-facteurs stricte (MFA) avec clés physiques FIDO2`,
          `Micro-segmentation réseau interdisant tout mouvement latéral d'un intrus`,
          `Chiffrement post-quantique de toutes les bases de données et flux d'échange`,
          `Supervision automatisée des accès révoquant immédiatement les sessions anormales`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit de Posture de Sécurité & Cartographie des Risques (${s})`,
            deliverable: `Rapport d'analyse des risques (EBIOS RM) avec identification des points d'entrée critiques`,
            format: `Dossier d'audit de sécurité des systèmes d'information (PSSI)`,
            estimated_hours: 24,
            trade_rationale: `Évaluation exhaustive du niveau de vulnérabilité de l'infrastructure de ${c}.`
          },
          {
            task_name: `Implémentation des Règles de Cloisonnement Réseau & Zero-Trust`,
            deliverable: `Micro-segmentation active et politiques d'accès conditionnel strictes`,
            format: `Configurations réseau durcies & politiques IAM appliquées`,
            estimated_hours: 32,
            trade_rationale: `Même en cas de compromission d'un poste, le reste de l'entreprise demeure inviolable.`
          },
          {
            task_name: `Simulation de Crise Cyber & Validation de la Continuité d'Activité`,
            deliverable: `Rapport d'exercice de cyber-attaque et validation de la restauration d'urgence`,
            format: `Procédure de reprise d'activité (PRA) validée et testée`,
            estimated_hours: 18,
            trade_rationale: `Preuve que l'entreprise peut redémarrer en moins de 2 heures en cas de sinistre.`
          }
        ],
        visualVibe: 'Topologie réseau blindée, noir mat et rouge d’alerte maîtrisé, serrures cryptographiques',
        innovationScore: 96,
        feasibilityScore: 94,
        impactScore: 98
      },
      {
        titleTemplate: (s, c) => `Boîtier Pare-Feu Matériel & Sonde Réseau Dédiée pour ${c}`,
        tagline: (s, c, sec) => `Déploiement d'une appliance réseau physique durcie conçu par ${s} pour le site de ${c}`,
        category: 'Matériel Réseau Sécurisé & Sonde d’Intrusion',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Interpose une barrière matérielle inspectant chaque paquet pour résoudre "${p}".`,
        solvesProblem: (p, c) => `Empêche les fuites de données physiques et isole les équipements vulnérables de "${p}".`,
        supportsMission: (m, c) => `Garantit la sécurité physique des infrastructures critiques de "${m}".`,
        features: (s, c) => [
          `Boîtier rackable métallique durci résistant aux perturbations électromagnétiques`,
          `Sonde de détection passive inspectant les flux en temps réel sans ralentissement`,
          `Chiffrement matériel via puce TPM 2.0 dédiée`,
          `Déconnexion physique d'urgence par interrupteur matériel inviolable`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Configuration & Durcissement du Boîtier Pare-Feu Matériel (${s})`,
            deliverable: `Appliance réseau installée avec OS durci sans aucun service inutile`,
            format: `Équipement matériel configuré & fiches de branchement`,
            estimated_hours: 22,
            trade_rationale: `Fermeture de tous les ports non strictement indispensables au métier.`
          },
          {
            task_name: `Mise en Place des Règles de Filtrage Profond (DPI) & Sondes IDS/IPS`,
            deliverable: `Système de détection automatique des signatures d'attaque déployé`,
            format: `Règles Suricata / Snort actives et testées`,
            estimated_hours: 26,
            trade_rationale: `Blocage en une milliseconde de tout paquet malicieux tentant de franchir le périmètre.`
          },
          {
            task_name: `Test de Débit & Résistance aux Tentatives d'Inondation Réseau`,
            deliverable: `Rapport de tenue de charge réseau à débit maximal garanti sans perte de paquets`,
            format: `Rapport de métrologie réseau certifié`,
            estimated_hours: 14,
            trade_rationale: `Garantie que la sécurité ne ralentit pas les activités quotidiennes des équipes.`
          }
        ],
        visualVibe: 'Boîtier rack 1U noir texturé, voyants LED réseau vert clignotants, connectique dorée',
        innovationScore: 93,
        feasibilityScore: 95,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Campagne de Tests d'Intrusion (Pentest) & Rapport de Vulnérabilités de ${c}`,
        tagline: (s, c, sec) => `Simulation d'attaques éthiques en conditions réelles par ${s} pour éprouver la solidité de ${c}`,
        category: 'Pentest & Piratage Éthique Certifié',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Adopte l'état d'esprit d'un attaquant pour découvrir les failles cachées de "${p}".`,
        solvesProblem: (p, c) => `Révèle et corrige les failles avant que des criminels ne les exploitent sur "${p}".`,
        supportsMission: (m, c) => `Fournit l'attestation de sécurité indispensable aux contrats majeurs pour "${m}".`,
        features: (s, c) => [
          `Test d'intrusion externe (sites web, API, accès distants)`,
          `Test d'intrusion interne simulant un attaquant ayant déjà un accès au réseau`,
          `Simulations d'ingénierie sociale (campagnes de phishing réalistes)`,
          `Preuves de concept (PoC) filmées et recommandations pas à pas pour corriger`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Reconnaissance & Cartographie de la Surface d'Attaque Externe (${s})`,
            deliverable: `Inventaire de toutes les portes d'entrée potentielles accessibles sur Internet`,
            format: `Rapport de surface d'exposition & adresses IP identifiées`,
            estimated_hours: 18,
            trade_rationale: `Découverte des serveurs oubliés ou sous-domaines non sécurisés de ${c}.`
          },
          {
            task_name: `Tentatives d'Exploitation des Failles Applicatives (OWASP Top 10)`,
            deliverable: `Tests d'injections SQL, contournements d'authentification et élévation de privilèges`,
            format: `Rapport technique de pentest avec preuves d'exploitation détaillées`,
            estimated_hours: 32,
            trade_rationale: `Vérification concrète de la possibilité de voler des données réelles.`
          },
          {
            task_name: `Restitution des Vulnérabilités & Contre-Visite de Validation`,
            deliverable: `Présentation aux développeurs des correctifs et re-test après correction`,
            format: `Attestation officielle de test d'intrusion (Pentest Cleared)`,
            estimated_hours: 16,
            trade_rationale: `Certification officielle utilisable auprès des clients et assureurs de ${c}.`
          }
        ],
        visualVibe: 'Rapports de pentest classifiés rigoureux, extraits de code annotés, sceau de certification',
        innovationScore: 94,
        feasibilityScore: 97,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Centre de Surveillance SOC & Détection des Menaces 24/7 pour ${c}`,
        tagline: (s, c, sec) => `Surveillance continue des alertes et réponse immédiate aux incidents par ${s}`,
        category: 'SOC & Détection en Temps Réel',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Installe une tour de contrôle veillant jour et nuit pour éteindre toute menace sur "${p}".`,
        solvesProblem: (p, c) => `Réduit le temps de détection d'une intrusion de plusieurs mois à quelques minutes sur "${p}".`,
        supportsMission: (m, c) => `Assure la tranquillité d'esprit nécessaire pour se concentrer sur "${m}".`,
        features: (s, c) => [
          `Collecte et corrélation de millions de journaux d'événements (SIEM) par seconde`,
          `Agents de détection sur les postes de travail (EDR) bloquant les comportements suspects`,
          `Playbooks d'isolation automatique déconnectant un poste infecté instantanément`,
          `Rapports quotidiens et mensuels sur les menaces neutralisées`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Déploiement des Collecteurs de Journaux SIEM & Agents EDR (${s})`,
            deliverable: `Infrastructure de surveillance connectant 100% des serveurs et postes`,
            format: `Architecture SIEM/EDR opérationnelle & règles de corrélation`,
            estimated_hours: 24,
            trade_rationale: `Visibilité en temps réel sur le moindre événement anormal survenant chez ${c}.`
          },
          {
            task_name: `Programmation des Règles de Détection Personnalisées au Secteur ${sec}`,
            deliverable: `Algorithmes de détection des mouvements anormaux de données financières ou métier`,
            format: `Règles de corrélation Sigma/SIEM déployées`,
            estimated_hours: 26,
            trade_rationale: `Élimination des faux positifs pour ne réveiller les équipes que sur les vraies menaces.`
          },
          {
            task_name: `Mise en Place des Procédures de Réponse à Incident (SOAR)`,
            deliverable: `Scénarios automatisés d'isolement de machine et révocation de compte compromise`,
            format: `Playbooks d'intervention d'urgence validés`,
            estimated_hours: 16,
            trade_rationale: `Neutralisation d'une attaque en quelques secondes sans attendre l'intervention humaine.`
          }
        ],
        visualVibe: 'Écrans de veille de cybersécurité sombres, alertes hiérarchisées, sérénité',
        innovationScore: 95,
        feasibilityScore: 95,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Coffre-Fort Cryptographique & Gestion des Clés Secrètes de ${c}`,
        tagline: (s, c, sec) => `Sécurisation matérielle des mots de passe, certificats et clés API par ${s}`,
        category: 'Cryptographie & Gestion des Secrets',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Enferme les accès vitaux dans un sanctuaire chiffré pour éliminer les fuites de "${p}".`,
        solvesProblem: (p, c) => `Fait disparaître les mots de passe éparpillés ou codés en dur causant "${p}".`,
        supportsMission: (m, c) => `Blindage indispensable pour préserver la confiance des partenaires de "${m}".`,
        features: (s, c) => [
          `Gestionnaire centralisé de secrets (HashiCorp Vault / KMS certifié)`,
          `Rotation automatique des mots de passe de bases de données et clés API`,
          `Chiffrement au repos avec contrôle strict des accès par quorum`,
          `Suppression totale des secrets stockés dans les dépôts de code source`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Scan des Dépôts de Code & Éradication des Clés Exposées (${s})`,
            deliverable: `Nettoyage complet de l'historique Git et révocation des clés compromises`,
            format: `Rapport de dépollution de secrets & clés révoquées`,
            estimated_hours: 16,
            trade_rationale: `Fermeture immédiate des accès qui auraient pu fuiter par mégarde.`
          },
          {
            task_name: `Déploiement du Coffre-Fort de Secrets Centralisé (Vault)`,
            deliverable: `Instance de coffre-fort chiffrée hautement disponible avec clés scellées`,
            format: `Cluster Vault opérationnel & politiques de déverrouillage`,
            estimated_hours: 26,
            trade_rationale: `Distribution sécurisée des identifiants aux applications à la volée.`
          },
          {
            task_name: `Automatisation de la Rotation des Clés & Intégration Applicative`,
            deliverable: `Pipelines renouvelant automatiquement les accès tous les 30 jours sans coupure`,
            format: `Scripts de rotation automatique & documentation développeurs`,
            estimated_hours: 18,
            trade_rationale: `Rend toute clé dérobée inutile au bout de quelques heures.`
          }
        ],
        visualVibe: 'Coffres-forts géométriques, clés cryptographiques tronquées, haute rigueur',
        innovationScore: 94,
        feasibilityScore: 96,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Clé Physique FIDO2 & Kit d'Authentification Hors-Ligne pour ${c}`,
        tagline: (s, c, sec) => `Distribution de clés physiques de sécurité biométriques configurées par ${s}`,
        category: 'Matériel d’Authentification Physique',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Substitue aux mots de passe vulnérables un jeton physique inviolable pour résoudre "${p}".`,
        solvesProblem: (p, c) => `Rend le phishing et le vol d'identifiants mathématiquement impossibles sur "${p}".`,
        supportsMission: (m, c) => `Fournit le plus haut niveau de protection mondiale pour "${m}".`,
        features: (s, c) => [
          `Clés USB/NFC sécurisées à puce cryptographique certifiée FIPS 140-3`,
          `Obligation d'un contact physique tactile pour valider toute connexion sensible`,
          `Résistance totale aux attaques d'interception d'authentification (Man-in-the-Middle)`,
          `Clés de secours pré-enregistrées en lieu sûr scellées`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Programmation & Enrôlement des Clés Physiques de Sécurité (${s})`,
            deliverable: `Lot de clés FIDO2 personnalisées et associées aux comptes administrateurs de ${c}`,
            format: `Clés physiques opérationnelles & registre des identifiants matériels`,
            estimated_hours: 18,
            trade_rationale: `Configuration matérielle inviolable résistant aux attaques logicielles.`
          },
          {
            task_name: `Verrouillage des Accès aux Serveurs & Désactivation des Mots de Passe`,
            deliverable: `Passage à l'authentification 100% Passwordless sur l'infrastructure critique`,
            format: `Politiques d'authentification sans mot de passe appliquées`,
            estimated_hours: 20,
            trade_rationale: `Impossibilité technique pour quiconque de se connecter sans la clé physique.`
          },
          {
            task_name: `Procédure de Récupération d'Urgence & Clés de Secours Scellées`,
            deliverable: `Protocole documenté pour remplacer une clé perdue en 15 minutes sans risque`,
            format: `Guide de continuité d'accès & coffre de secours physique`,
            estimated_hours: 12,
            trade_rationale: `Prévention de tout blocage opérationnel d'un dirigeant ayant égaré sa clé.`
          }
        ],
        visualVibe: 'Clés matérielles noires et or brossé, capteurs tactiles discrets, solidité',
        innovationScore: 92,
        feasibilityScore: 98,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Conformité RGPD, NIS 2 & DORA Clé en Main pour ${c}`,
        tagline: (s, c, sec) => `Mise en conformité réglementaire et tenue du registre légal par ${s}`,
        category: 'Conformité Réglementaire & DPO',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Met l'entreprise en règle absolue pour neutraliser les sanctions juridiques de "${p}".`,
        solvesProblem: (p, c) => `Écarte les amendes colossales et rassure les clients institutionnels sur "${p}".`,
        supportsMission: (m, c) => `Ouvre la voie aux contrats publics et bancaires nécessaires à "${m}".`,
        features: (s, c) => [
          `Registre des traitements de données personnelles conforme et à jour`,
          `Analyses d'impact sur la protection des données (AIPD) formalisées`,
          `Politique de sécurité et mentions légales conformes aux directives européennes`,
          `Procédure d'alerte et notification CNIL en moins de 72 heures en cas d'incident`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit des Traitements de Données & Rédaction du Registre Légal (${s})`,
            deliverable: `Registre officiel exhaustif des données personnelles traitées par ${c}`,
            format: `Registre RGPD officiel & cartographie des sous-traitants`,
            estimated_hours: 20,
            trade_rationale: `Justification immédiate de la conformité en cas de contrôle de la CNIL.`
          },
          {
            task_name: `Rédaction des Analyses d'Impact (AIPD) sur les Traitements Critiques`,
            deliverable: `Dossiers d'évaluation des risques pour les droits des personnes rédigés`,
            format: `Dossiers AIPD formalisés conformes au standard CNIL`,
            estimated_hours: 22,
            trade_rationale: `Couverture légale complète sur les algorithmes ou collectes sensibles.`
          },
          {
            task_name: `Sensibilisation des Équipes & Simulations de Contrôle Réglementaire`,
            deliverable: `Atelier pratique pour les salariés et attestation de conformité d'entreprise`,
            format: `Attestation de conformité réglementaire & supports d'équipe`,
            estimated_hours: 14,
            trade_rationale: `Preuve d'une gouvernance active et responsable au sein de ${c}.`
          }
        ],
        visualVibe: 'Documents juridiques estampillés officiels, matrices de conformité au vert',
        innovationScore: 89,
        feasibilityScore: 99,
        impactScore: 95
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: STRATÉGIE, BUSINESS & DIRECTION
  // =========================================================================
  private static getStrategyBusinessArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Machine de Vente Grands Comptes & Closing Commercial par ${s}`,
        tagline: (s, c, sec) => `Négociation, structuration d'offres à forte marge et signature de contrats par ${s} pour ${c}`,
        category: 'Business Development & Vente Complexe',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Prend en main les négociations de haut niveau pour convertir les opportunités bloquées sur "${p}".`,
        solvesProblem: (p, c) => `Débloque les signatures de contrats majeurs pour mettre fin à la sous-monétisation de "${p}".`,
        supportsMission: (m, c) => `Apporte les flux financiers massifs nécessaires pour financer "${m}".`,
        features: (s, c) => [
          `Méthodologie de vente stratégique grands comptes (MEDDIC / Challenger Sale)`,
          `Propositions commerciales sur-mesure démontrant un retour sur investissement chiffré`,
          `Négociation des clauses contractuelles et levée des objections décisionnelles`,
          `Sécurisation de contrats récurrents pluriannuels garantissant le chiffre d'affaires`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Cartographie des Comptes Stratégiques & Prise de Contact Top-Management (${s})`,
            deliverable: `Plan de compte détaillé ciblant les 20 plus grands clients potentiels du secteur ${sec}`,
            format: `Dossiers de comptes cibles & organigrammes décisionnels`,
            estimated_hours: 22,
            trade_rationale: `Identification des véritables décideurs finaux détenant les budgets.`
          },
          {
            task_name: `Conception d'Offres Commerciales à Forte Valeur Ajoutée & Pitchs Dédiés`,
            deliverable: `Propositions d'affaires percutantes intégrant business case et calcul de ROI`,
            format: `Présentations commerciales exécutives & modèles financiers`,
            estimated_hours: 28,
            trade_rationale: `Démonstration indiscutable que la solution de ${c} rapporte plus qu'elle ne coûte.`
          },
          {
            task_name: `Conduite des Négociations Contractuelles & Closing des Accords`,
            deliverable: `Contrats cadres négociés et signés sans concession excessive sur les marges`,
            format: `Contrats commerciaux signés & plans de facturation`,
            estimated_hours: 20,
            trade_rationale: `Apport direct de revenus pérennes et sécurisés pour l'entreprise.`
          }
        ],
        visualVibe: 'Propositions de prestige reliées cuir ou PDF épurés, graphiques de ROI limpides',
        innovationScore: 92,
        feasibilityScore: 97,
        impactScore: 98
      },
      {
        titleTemplate: (s, c) => `Plateforme E-Commerce Haute Conversion & Boutique Scalable de ${c}`,
        tagline: (s, c, sec) => `Orchestration des stocks, tunnels d'achat ultra-rapides et merchandising par ${s}`,
        category: 'E-Commerce & Vente Marchande',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Optimise l'ensemble de la machinerie e-commerce pour faire exploser le chiffre d'affaires sur "${p}".`,
        solvesProblem: (p, c) => `Éradique les abandons de panier et maximise la valeur moyenne des commandes sur "${p}".`,
        supportsMission: (m, c) => `Démultiplie les volumes de vente mondiaux nécessaires pour accomplir "${m}".`,
        features: (s, c) => [
          `Tunnel d'achat en une seule étape (One-step checkout) avec paiement par Apple Pay/Google Pay`,
          `Gestionnaire de catalogue multi-devises et synchronisation des stocks en temps réel`,
          `Moteur de recommandations croisées (Upsell / Cross-sell) augmentant le panier moyen`,
          `Intégration automatique avec les transporteurs logistiques pour suivi immédiat des colis`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Refonte du Tunnel de Commande & Intégration des Paiements Instantanés (${s})`,
            deliverable: `Passerelle d'encaissement fluide sans friction avec zéro frais cachés`,
            format: `Boutique en ligne déployée & paiements testés`,
            estimated_hours: 28,
            trade_rationale: `Réduction du temps de commande à moins de 30 secondes.`
          },
          {
            task_name: `Mise en Place du Merchandising Visuel & Moteurs d'Offres Bundles`,
            deliverable: `Offres groupées dynamiques et promotions saisonnières automatisées`,
            format: `Configuration de catalogue & bannières promotionnelles`,
            estimated_hours: 24,
            trade_rationale: `Hausse immédiate de 25% du panier moyen dépensé par client.`
          },
          {
            task_name: `Synchronisation Logistique & Automatisation du Suivi des Expéditions`,
            deliverable: `Liaison automatique entre les commandes et les entrepôts d'expédition`,
            format: `Connecteurs logistiques actifs & emails de suivi expédition`,
            estimated_hours: 16,
            trade_rationale: `Zéro erreur d'expédition et réassurance continue du client jusqu'à la livraison.`
          }
        ],
        visualVibe: 'Fiches produits haute définition, boutons d’achat immédiats, confiance totale',
        innovationScore: 93,
        feasibilityScore: 96,
        impactScore: 97
      },
      {
        titleTemplate: (s, c) => `Terminal Point de Vente (POS) & Caisse Enregistreuse Mobile pour ${c}`,
        tagline: (s, c, sec) => `Matériel de paiement et d'encaissement physique connecté déployé par ${s}`,
        category: 'Terminal de Paiement Physique (POS) & Caisse',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Équipe les points de vente physiques d'un terminal moderne pour fluidifier "${p}".`,
        solvesProblem: (p, c) => `Supprime les files d'attente à la caisse et réconcilie instantanément les ventes de "${p}".`,
        supportsMission: (m, c) => `Assure une présence phygitale irréprochable au service de "${m}".`,
        features: (s, c) => [
          `Terminal tactile compact avec lecteur de cartes sans contact et QR codes intégré`,
          `Synchronisation instantanée avec les stocks et la comptabilité cloud`,
          `Fonctionnement hors-ligne autonome en cas de coupure Internet temporaire`,
          `Édition de reçus numériques par SMS ou email sans gaspillage de papier`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Configuration des Terminaux de Paiement & Sécurisation des Flux (${s})`,
            deliverable: `Flotte de terminaux POS configurés, cryptés et prêts à encaisser`,
            format: `Terminaux physiques opérationnels & protocoles bancaires certifiés`,
            estimated_hours: 22,
            trade_rationale: `Conformité absolue aux normes de sécurité bancaire PCI-DSS.`
          },
          {
            task_name: `Liaison en Temps Réel avec le Logiciel de Gestion des Stocks`,
            deliverable: `Déduction immédiate des articles vendus pour éviter toute rupture`,
            format: `API de synchronisation caisse-stock opérationnelle`,
            estimated_hours: 24,
            trade_rationale: `Visibilité parfaite sur les stocks restants en temps réel.`
          },
          {
            task_name: `Formation Rapide des Équipes de Vente & Guide de Dépannage`,
            deliverable: `Prise en main des encaissements en moins de 10 minutes par les vendeurs`,
            format: `Fiches mémos de caisse & manuel d'utilisation rapide`,
            estimated_hours: 12,
            trade_rationale: `Fluidité absolue en boutique sans aucun ralentissement aux heures de pointe.`
          }
        ],
        visualVibe: 'Terminaux tactiles noirs mats épurés, écran lumineux haute lisibilité, finitions soignées',
        innovationScore: 91,
        feasibilityScore: 97,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Programme d'Expansion Client & Réduction du Churn (Customer Success) de ${c}`,
        tagline: (s, c, sec) => `Onboarding d'élite, suivi proactif et ventes additionnelles par ${s}`,
        category: 'Customer Success & Expansion de Revenu',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Chouchoute et fidélise les clients existants pour tarir les résiliations de "${p}".`,
        solvesProblem: (p, c) => `Baisse le taux de désabonnement à son niveau minimum pour sécuriser les acquis de "${p}".`,
        supportsMission: (m, c) => `Garantit la base de clients solide requise pour propulser "${m}".`,
        features: (s, c) => [
          `Parcours d'accueil (Onboarding) guidé garantissant une prise en main en 7 jours`,
          `Tableau de bord du score de santé client (Health Score) alertant sur les insatisfactions`,
          `Revues trimestrielles de performance (QBR) montrant la valeur créée au client`,
          `Génération d'opportunités de ventes additionnelles (Upsell) naturelles et consenties`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception du Parcours d'Onboarding Client Haut de Gamme (${s})`,
            deliverable: `Kit de bienvenue, vidéos de prise en main et calendrier d'accompagnement`,
            format: `Portail d'onboarding client & modèle de plan de lancement`,
            estimated_hours: 20,
            trade_rationale: `Création d'un premier contact mémorable générant un attachement immédiat.`
          },
          {
            task_name: `Déploiement du Système d'Alerte Préventive du Churn (Health Score)`,
            deliverable: `Indicateur composite surveillant l'utilisation réelle du logiciel par le client`,
            format: `Tableau de bord de suivi de santé client automatisé`,
            estimated_hours: 22,
            trade_rationale: `Intervention proactive avant même que le client n'envisage de résilier.`
          },
          {
            task_name: `Conduite des Revues de Valeur Trimestrielles & Négociation d'Upsell`,
            deliverable: `Présentations de bilan mettant en valeur le gain de temps et d'argent apporté`,
            format: `Dossiers de revue de valeur (QBR) & avenants d'extension de contrat`,
            estimated_hours: 18,
            trade_rationale: `Génération d'un revenu d'expansion net positif (Net Retention Rate > 115%).`
          }
        ],
        visualVibe: 'Graphiques de valeur client en hausse constante, attestations de satisfaction',
        innovationScore: 91,
        feasibilityScore: 98,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Architecture des Opérations Commerciales (Sales Ops) de ${c}`,
        tagline: (s, c, sec) => `Automatisation du CRM, prévision des ventes et optimisation des processus par ${s}`,
        category: 'Sales Operations & CRM Intelligence',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Structure et automatise l'appareil commercial pour éliminer les pertes de deals de "${p}".`,
        solvesProblem: (p, c) => `Fournit une visibilité totale sur le pipeline et accélère les cycles de vente de "${p}".`,
        supportsMission: (m, c) => `Permet une scalabilité commerciale industrielle pour exécuter "${m}".`,
        features: (s, c) => [
          `CRM centralisé (HubSpot/Salesforce) débarrassé de toute saisie manuelle redondante`,
          `Rapports prévisionnels de revenus (Sales Forecasting) fiables à 95%`,
          `Attribution automatique des prospects aux meilleurs commerciaux selon leurs compétences`,
          `Playbook de vente officiel documentant chaque étape du cycle de signature`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit & Restructuration Complète du CRM d'Entreprise (${s})`,
            deliverable: `Pipelines de vente nettoyés avec étapes claires et champs obligatoires stricts`,
            format: `CRM configuré & automatisations de mise à jour actives`,
            estimated_hours: 22,
            trade_rationale: `Fin des deals oubliés et des informations commerciales dispersées.`
          },
          {
            task_name: `Automatisation des Tâches Administratives des Commerciaux`,
            deliverable: `Génération automatique des devis, rappels d'appels et comptes-rendus d'échange`,
            format: `Workflows d'automatisation CRM opérationnels`,
            estimated_hours: 24,
            trade_rationale: `Les commerciaux passent 80% de leur temps à vendre plutôt qu'à remplir des fiches.`
          },
          {
            task_name: `Création du Tableau de Bord de Prévision Financière (Forecast)`,
            deliverable: `Tableau de bord dynamique prédisant le chiffre d'affaires du trimestre à venir`,
            format: `Dashboard de prévision des ventes pour la direction générale`,
            estimated_hours: 16,
            trade_rationale: `Sérénité totale de la direction sur les rentrées de trésorerie futures.`
          }
        ],
        visualVibe: 'Pipelines commerciaux fluides, jauges de prévisions fiables, organisation millimétrée',
        innovationScore: 92,
        feasibilityScore: 97,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Feuille de Route de Transformation Digitale Globale de ${c}`,
        tagline: (s, c, sec) => `Modernisation des processus métier traditionnels et conduite du changement par ${s}`,
        category: 'Transformation Digitale & Modernisation Organisationnelle',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Insuffle les méthodes et technologies numériques pour réveiller les processus de "${p}".`,
        solvesProblem: (p, c) => `Bannit les lourdeurs bureaucratiques et les pertes de données causées par "${p}".`,
        supportsMission: (m, c) => `Garantit la pérennité et la compétitivité future au cœur de "${m}".`,
        features: (s, c) => [
          `Diagnostic exhaustif des processus papier ou manuels à dématérialiser`,
          `Sélection de solutions logicielles modernes adaptées au budget et aux compétences`,
          `Plan de conduite du changement associant les collaborateurs à chaque étape`,
          `Mesure des gains de temps et de productivité réels générés par la digitalisation`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit de Maturité Numérique & Identification des Processus Obsolètes (${s})`,
            deliverable: `Cartographie des 5 processus internes les plus inefficaces à digitaliser en priorité`,
            format: `Dossier de diagnostic de maturité digitale`,
            estimated_hours: 20,
            trade_rationale: `Ciblage des chantiers où le passage au digital aura un effet spectaculaire.`
          },
          {
            task_name: `Cadrage & Implémentation des Nouveaux Outils Collaboratifs Dématérialisés`,
            deliverable: `Déploiement des solutions retenues et suppression définitive du papier sur les flux clés`,
            format: `Processus digitalisés opérationnels & formations utilisateurs`,
            estimated_hours: 28,
            trade_rationale: `Adoption sereine sans rejet ni perturbation de l'activité quotidienne.`
          },
          {
            task_name: `Bilan d'Efficacité & Mesure des Heures de Travail Récupérées`,
            deliverable: `Rapport chiffré démontrant la réduction des délais de traitement de 70%`,
            format: `Bilan de retour sur investissement de la transformation`,
            estimated_hours: 14,
            trade_rationale: `Valorisation concrète du succès de la démarche auprès des actionnaires.`
          }
        ],
        visualVibe: 'Schémas de processus avant/après limpides, modernité sereine, clarté',
        innovationScore: 90,
        feasibilityScore: 98,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Cadre d'Objectifs OKR & Alignement Stratégique de Direction de ${c}`,
        tagline: (s, c, sec) => `Déploiement du framework OKR par ${s} pour synchroniser tous les départements vers l'ambition`,
        category: 'Direction des Opérations & Alignement Stratégique',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Focalise toute l'entreprise sur des résultats mesurables pour détruire l'inertie de "${p}".`,
        solvesProblem: (p, c) => `Supprime les divergences d'objectifs entre services pour faire disparaître "${p}".`,
        supportsMission: (m, c) => `Mobilise l'ensemble de l'organisation derrière le triomphe de "${m}".`,
        features: (s, c) => [
          `Définition des 3 objectifs majeurs d'entreprise (Objectives) déclinés par pôle`,
          `Indicateurs clés mesurables trimestriels (Key Results) sans complaisance`,
          `Tableau de bord de suivi partagé à tous les collaborateurs pour une transparence totale`,
          `Rituels de bilan trimestriel célébrant les victoires et ajustant le tir`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Séminaire de Cadrage Stratégique avec le Comité Exécutif (${s})`,
            deliverable: `Formulation des objectifs d'entreprise annuels et trimestriels percutants`,
            format: `Matrice des OKR stratégiques d'entreprise validée`,
            estimated_hours: 18,
            trade_rationale: `Alignement total des dirigeants sur les seules priorités qui comptent.`
          },
          {
            task_name: `Déclinaison Opérationnelle des OKR par Département`,
            deliverable: `Ateliers avec chaque équipe pour définir leurs Key Results chiffrés associés`,
            format: `Feuilles de route OKR départementales interconnectées`,
            estimated_hours: 24,
            trade_rationale: `Chaque collaborateur sait exactement comment son travail contribue au succès global.`
          },
          {
            task_name: `Animation du Suivi Mensuel & Préparation du Bilan de Trimestre`,
            deliverable: `Tableau de bord dynamique d'avancement et célébration des paliers atteints`,
            format: `Tableau de bord OKR en direct & bilan trimestriel d'entreprise`,
            estimated_hours: 14,
            trade_rationale: `Maintien de la dynamique et culture de responsabilisation positive.`
          }
        ],
        visualVibe: 'Tableaux de bord d’objectifs partagés, pourcentages d’avancement verts, dynamisme collectif',
        innovationScore: 91,
        feasibilityScore: 98,
        impactScore: 96
      }
    ];
  }

  // =========================================================================
  // ARCHETYPES: MÉTIERS TRANSVERSES (HR, LEGAL, WELLBEING)
  // =========================================================================
  private static getTransverseArchetypes(skillName: string): CraftOpportunityArchetype[] {
    return [
      {
        titleTemplate: (s, c) => `Chasse de Têtes & Recrutement des Talents Critiques pour ${c}`,
        tagline: (s, c, sec) => `Sourcing ultra-ciblé et intégration des meilleurs profils rares de la tech par ${s}`,
        category: 'Recrutement IT & Chasse de Profils Pénuriques',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Attire les compétences d'ingénierie manquantes indispensables pour résoudre "${p}".`,
        solvesProblem: (p, c) => `Pourvoit rapidement les postes clés bloquant l'avancement sur "${p}".`,
        supportsMission: (m, c) => `Constitue l'équipe de choc indispensable à l'accomplissement de "${m}".`,
        features: (s, c) => [
          `Sourcing direct des meilleurs profils en poste sans passer par des annonces passives`,
          `Évaluation technique et adéquation culturelle approfondie`,
          `Accompagnement de l'offre et négociation pour garantir 100% d'acceptation`,
          `Processus de recrutement accéléré en moins de 21 jours`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Cadrage des Fiches de Poste & Cartographie des Entreprises Cibles (${s})`,
            deliverable: `Définition des compétences indispensables et liste des viviers de talents`,
            format: `Dossier de ciblage de recrutement & scorecards d'évaluation`,
            estimated_hours: 16,
            trade_rationale: `Précision absolue sur le profil recherché pour ne pas perdre de temps.`
          },
          {
            task_name: `Chasse Directe, Entretiens d'Évaluation & Présentation de Shortlists`,
            deliverable: `Présentation de 3 candidats exceptionnels déjà validés techniquement et motivés`,
            format: `Fiches d'évaluation détaillées des candidats & synthèses d'entretiens`,
            estimated_hours: 26,
            trade_rationale: `Les dirigeants de ${c} ne rencontrent que des profils prêts à être recrutés.`
          },
          {
            task_name: `Accompagnement de l'Offre & Suivi de l'Intégration (Onboarding)`,
            deliverable: `Signature de la promesse d'embauche et plan d'intégration des 90 premiers jours`,
            format: `Contrat de travail signé & guide d'onboarding collaborateur`,
            estimated_hours: 14,
            trade_rationale: `Sécurisation de la prise de poste et fidélisation dès le premier jour.`
          }
        ],
        visualVibe: 'Dossiers de candidature épurés, grilles d’évaluation objectives, professionnalisme',
        innovationScore: 91,
        feasibilityScore: 98,
        impactScore: 96
      },
      {
        titleTemplate: (s, c) => `Bouclier Juridique Numérique & Contrats SaaS Blindés de ${c}`,
        tagline: (s, c, sec) => `Sécurisation de la propriété intellectuelle, contrats clients et CGV par ${s}`,
        category: 'Droit du Numérique & Protection des Actifs',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Verrouille juridiquement les actifs immatériels et les engagements face à "${p}".`,
        solvesProblem: (p, c) => `Écarte tout risque de litige financier ou de contestation de propriété lié à "${p}".`,
        supportsMission: (m, c) => `Protège la valeur patrimoniale de l'entreprise au service de "${m}".`,
        features: (s, c) => [
          `Contrats cadres de vente logicielle (SaaS Agreement) protégeant les marges`,
          `Conditions Générales de Vente et d'Utilisation (CGV/CGU) irréprochables`,
          `Protection absolue de la propriété intellectuelle du code et des algorithmes`,
          `Politique de conformité légale évitant tout blocage lors de levées de fonds`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit Juridique des Contrats Existants & Détection des Risques (${s})`,
            deliverable: `Rapport identifiant les clauses dangereuses ou imprécises dans les contrats de ${c}`,
            format: `Audit de conformité contractuelle & plan de révision juridique`,
            estimated_hours: 18,
            trade_rationale: `Suppression des responsabilités financières disproportionnées.`
          },
          {
            task_name: `Rédaction des Contrats SaaS & CGV/CGU Sur-Mesure`,
            deliverable: `Modèles de contrats commerciaux équilibrés et protecteurs prêts à la signature`,
            format: `Contrats types finalisés Word/PDF avec clauses de non-responsabilité`,
            estimated_hours: 24,
            trade_rationale: `Accélération du cycle de vente sans blocage interminable par les juristes clients.`
          },
          {
            task_name: `Dossier de Dépôt et Protection de la Propriété Intellectuelle`,
            deliverable: `Horodatage probatoire des codes sources et dépôt officiel des marques clés`,
            format: `Certificats d'antériorité de droits d'auteur & dépôts INPI`,
            estimated_hours: 14,
            trade_rationale: `Inviolabilité légale des actifs logiciels développés par ${c}.`
          }
        ],
        visualVibe: 'Clauses juridiques limpides et protectrices, sceau officiel de conformité',
        innovationScore: 90,
        feasibilityScore: 99,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Programme de Culture d'Entreprise, Rétention & Bien-Être au Travail de ${c}`,
        tagline: (s, c, sec) => `Structuration des rituels internes, prévention de l'épuisement et cohésion d'équipe par ${s}`,
        category: 'Qualité de Vie au Travail & Culture d’Équipe',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Crée un environnement stimulant et bienveillant pour dissoudre le stress provoqué par "${p}".`,
        solvesProblem: (p, c) => `Stoppe le turnover et ravive la motivation des équipes face à "${p}".`,
        supportsMission: (m, c) => `Fournit l'énergie humaine collective indispensable à la réussite de "${m}".`,
        features: (s, c) => [
          `Baromètre régulier de satisfaction et santé mentale des équipes`,
          `Organisation de séminaires d'équipe et moments de partage authentiques`,
          `Optimisation des espaces de travail physiques et politiques de télétravail équilibrées`,
          `Dispositif d'écoute active et prévention des risques psychosociaux (burnout)`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Audit du Climat Social & Baromètre Anonyme d'Équipe (${s})`,
            deliverable: `Rapport bienveillant sur le niveau de motivation et sources d'usure des collaborateurs`,
            format: `Bilan de climat d'équipe & matrice des besoins exprimés`,
            estimated_hours: 16,
            trade_rationale: `Détection des signaux faibles de fatigue avant tout départ imprévu.`
          },
          {
            task_name: `Conception des Rituels d'Entreprise & Organisation du Séminaire Annuel`,
            deliverable: `Programme d'activités fédératrices et moments de respiration collectifs`,
            format: `Programme d'événements internes & logistique de séminaire`,
            estimated_hours: 22,
            trade_rationale: `Création de souvenirs forts renforçant la solidarité entre départements.`
          },
          {
            task_name: `Mise en Place de la Charte de Télétravail & Droit à la Déconnexion`,
            deliverable: `Règles claires de respect des horaires et d'efficacité des réunions internes`,
            format: `Charte de vie d'entreprise & guide d'hygiène de travail`,
            estimated_hours: 14,
            trade_rationale: `Protection durable de l'équilibre de vie des talents de ${c}.`
          }
        ],
        visualVibe: 'Sourires authentiques, espaces de travail chaleureux et lumineux, harmonie',
        innovationScore: 89,
        feasibilityScore: 99,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Plateforme Intranet & Portail RH Collaboratif de ${c}`,
        tagline: (s, c, sec) => `Espace numérique centralisé pour l'accueil, les congés et la formation déployé par ${s}`,
        category: 'Portail Collaboratif & Outils RH Digitaux',
        classification: 'TECH PRODUCT',
        skillAngle: (s, p) => `Dématérialise les processus administratifs pour alléger le quotidien face à "${p}".`,
        solvesProblem: (p, c) => `Supprime les lourdeurs de gestion des équipes pour concentrer l'énergie sur "${p}".`,
        supportsMission: (m, c) => `Offre une organisation interne moderne indispensable au scaling de "${m}".`,
        features: (s, c) => [
          `Portail collaboratif unique regroupant l'annuaire, les avantages et les documents`,
          `Demande et validation des congés en un clic avec calendrier d'équipe partagé`,
          `Base de connaissances des procédures internes et réponses aux questions RH`,
          `Parcours d'onboarding numérique accueillant chaque nouvel arrivant`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Paramétrage & Personnalisation du Portail Collaboratif (${s})`,
            deliverable: `Plateforme RH configurée aux couleurs de l'entreprise avec sécurité des accès`,
            format: `Portail intranet déployé & rôles d'accès configurés`,
            estimated_hours: 22,
            trade_rationale: `Centralisation de tous les flux administratifs en un lieu unique.`
          },
          {
            task_name: `Digitalisation des Dossiers du Personnel & Politiques de Congés`,
            deliverable: `Intégration des soldes et automatisation des circuits d'approbation managériale`,
            format: `Workflows d'approbation RH actifs et testés`,
            estimated_hours: 20,
            trade_rationale: `Élimination totale des formulaires papier ou emails égarés.`
          },
          {
            task_name: `Création du Module d'Accueil Numérique des Nouveaux Salariés`,
            deliverable: `Parcours interactif présentant l'entreprise, ses valeurs et ses outils clés`,
            format: `Module d'onboarding en ligne validé`,
            estimated_hours: 16,
            trade_rationale: `Accueil professionnel et valorisant dès le premier jour.`
          }
        ],
        visualVibe: 'Portail ergonomique chaleureux, photos d’équipes vivantes, clarté absolue',
        innovationScore: 90,
        feasibilityScore: 98,
        impactScore: 94
      },
      {
        titleTemplate: (s, c) => `Kit d'Onboarding Physique & Welcome Pack de ${c}`,
        tagline: (s, c, sec) => `Coffret physique de bienvenue et matériel de travail personnalisé par ${s}`,
        category: 'Welcome Pack & Matériel d’Intégration Physique',
        classification: 'PHYSICAL PRODUCT',
        skillAngle: (s, p) => `Marque l'entrée des nouveaux talents avec un coffret tangible d'excellence pour résoudre "${p}".`,
        solvesProblem: (p, c) => `Fait disparaître le sentiment d'abandon des nouvelles recrues face à "${p}".`,
        supportsMission: (m, c) => `Crée un sentiment d'appartenance puissant au service de "${m}".`,
        features: (s, c) => [
          `Coffret de bienvenue soigné aux couleurs et valeurs de ${c}`,
          `Matériel de travail pré-configuré (ordinateur portable sécurisé, accessoires ergonomiques)`,
          `Carnet d'accueil relié et lettre de bienvenue signée de la direction`,
          `Goodies utiles et durables de haute qualité (gourde inox, textile éthique)`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Conception du Coffret de Bienvenue & Sourcing Éco-Responsable (${s})`,
            deliverable: `Sélection des objets utiles et design du packaging d'accueil personnalisé`,
            format: `Prototype de welcome pack assemblé & devis de série`,
            estimated_hours: 18,
            trade_rationale: `Privilégier des objets durables réellement utilisés au quotidien.`
          },
          {
            task_name: `Rédaction & Mise en Page du Guide d'Accueil des Nouveaux Arrivants`,
            deliverable: `Carnet imprimé présentant la culture, l'histoire et les astuces de l'entreprise`,
            format: `Fichiers d'impression HD & exemplaires reliés`,
            estimated_hours: 18,
            trade_rationale: `Transmission chaleureuse de l'ADN de l'entreprise dès l'ouverture du carton.`
          },
          {
            task_name: `Logistique d'Expédition Automatisée au Domicile des Recrues`,
            deliverable: `Processus de préparation et livraison la veille du premier jour de travail`,
            format: `Protocole logistique opérationnel & suivi des réceptions`,
            estimated_hours: 12,
            trade_rationale: `Expérience sans faille même pour les collaborateurs en télétravail complet.`
          }
        ],
        visualVibe: 'Packaging soigné en carton kraft noble, objets de qualité, mot d’accueil manuscrit',
        innovationScore: 89,
        feasibilityScore: 98,
        impactScore: 93
      },
      {
        titleTemplate: (s, c) => `Audit des Écarts Salariaux & Grille de Rémunération Équitable de ${c}`,
        tagline: (s, c, sec) => `Normalisation des salaires, benchmarks de marché et transparence par ${s}`,
        category: 'Rémunération, Équité & Benchmarking Marché',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Établit une grille salariale transparente et juste pour couper court aux départs de "${p}".`,
        solvesProblem: (p, c) => `Maintient la loyauté des meilleurs ingénieurs face aux sollicitations concurrentes sur "${p}".`,
        supportsMission: (m, c) => `Attire et retient les talents d'exception nécessaires pour "${m}".`,
        features: (s, c) => [
          `Benchmark salarial exhaustif aligné sur les standards du marché tech`,
          `Grille de rémunération claire basée sur les niveaux d'impact réel`,
          `Suppression des disparités injustifiées et conformité à la transparence salariale`,
          `Politique d'intéressement, primes et stock-options (BSPCE) incitative`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Collecte des Données de Rémunération & Comparatif Sectoriel (${s})`,
            deliverable: `Étude comparative des salaires de ${c} face à 50 entreprises de référence du secteur ${sec}`,
            format: `Rapport de benchmark salarial & graphiques de positionnement`,
            estimated_hours: 18,
            trade_rationale: `Visibilité objective sur le niveau d'attractivité des offres de ${c}.`
          },
          {
            task_name: `Construction de la Grille des Niveaux de Compétences (Career Tracks)`,
            deliverable: `Arborescence claire des échelons et critères de progression pour chaque métier`,
            format: `Grille de niveaux d'ingénierie et de design documentée`,
            estimated_hours: 24,
            trade_rationale: `Chaque talent comprend exactement comment évoluer sans négociation arbitraire.`
          },
          {
            task_name: `Plan d'Alignement Budgétaire & Communication aux Équipes`,
            deliverable: `Simulation financière pour la direction et présentation transparente aux salariés`,
            format: `Modèle financier d'ajustement salarial & guide de communication`,
            estimated_hours: 14,
            trade_rationale: `Rétablissement de la confiance et sentiment d'équité partagé.`
          }
        ],
        visualVibe: 'Grilles analytiques transparentes, graphiques de déciles clairs, sérénité managériale',
        innovationScore: 90,
        feasibilityScore: 98,
        impactScore: 95
      },
      {
        titleTemplate: (s, c) => `Médiation Professionnelle & Résolution des Conflits Internes de ${c}`,
        tagline: (s, c, sec) => `Intervention neutre par ${s} pour restaurer la confiance et la synergie entre services`,
        category: 'Médiation & Dynamique d’Équipe',
        classification: 'SPECIALIZED SERVICE',
        skillAngle: (s, p) => `Régule les tensions relationnelles entre départements pour lever les blocages humains de "${p}".`,
        solvesProblem: (p, c) => `Restaure la coopération sincère là où les querelles de personnes bloquaient "${p}".`,
        supportsMission: (m, c) => `Dégage les freins psychologiques et rétablit la vélocité vers "${m}".`,
        features: (s, c) => [
          `Entretiens confidentiels individuels pour vider les ressentiments accumulés`,
          `Atelier de médiation constructive en terrain neutre avec règles d'écoute stricte`,
          `Élaboration d'engagements réciproques concrets et mesurables`,
          `Suivi à 30 et 60 jours pour s'assurer de la pacification pérenne`
        ],
        tasks: (s, c, sec, prob) => [
          {
            task_name: `Entretiens Individuels d'Écoute Active & Déminage des Rancœurs (${s})`,
            deliverable: `Diagnostic relationnel confidentiel identifiant les non-dits et blessures d'équipe`,
            format: `Rapport de synthèse de climat sans attribution nominative`,
            estimated_hours: 16,
            trade_rationale: `Permettre à chaque partie de s'exprimer sans crainte de jugement.`
          },
          {
            task_name: `Animation de la Session de Médiation & Réalignement d'Équipe`,
            deliverable: `Atelier de travail collaboratif aboutissant à un contrat moral de coopération`,
            format: `Protocole d'accord relationnel signé par les parties`,
            estimated_hours: 18,
            trade_rationale: `Passer du reproche sur le passé à l'engagement constructif sur l'avenir.`
          },
          {
            task_name: `Bilan d'Apaisement & Mesure de la Reprise de Synergie`,
            deliverable: `Point d'étape individuel confirmant la levée des blocages opérationnels`,
            format: `Rapport de suivi de pacification relationnelle`,
            estimated_hours: 12,
            trade_rationale: `Pérennisation du retour de la sérénité et de l'efficacité d'équipe.`
          }
        ],
        visualVibe: 'Table ronde épurée, écoute attentive, contrat moral d’équipe sobre et respecté',
        innovationScore: 89,
        feasibilityScore: 99,
        impactScore: 94
      }
    ];
  }
}
