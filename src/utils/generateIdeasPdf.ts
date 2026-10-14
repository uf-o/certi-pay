import { jsPDF } from 'jspdf';
import { Company, CreativeSkill, GeneratedOpportunity, SectorProduct } from '../types.js';

interface ExportIdeasPdfOptions {
  company: Company;
  skill?: CreativeSkill | null;
  customDiscipline?: string;
  selectedSectorProduct?: SectorProduct | null;
  opportunities: GeneratedOpportunity[];
  language?: 'fr' | 'en' | 'es';
}

export interface ExportIdeasPdfResult {
  doc: jsPDF;
  blobUrl: string;
  filename: string;
}

export function exportIdeasToPdf({
  company,
  skill,
  customDiscipline,
  opportunities,
  language = 'fr'
}: ExportIdeasPdfOptions): ExportIdeasPdfResult {
  const isFr = language === 'fr';

  // Format A4 portrait optimisé pour la lecture sur mobile, tablette et ordinateur
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // CONFIGURATION UNIVERSELLE DU MODE LECTURE (TOUS LECTEURS PDF : ADOBE, CHROME, EDGE, APPLE BOOKS, FOXIT, ETC.)
  // 1. Définition des métadonnées du document pour un titre propre dans la liseuse
  try {
    doc.setProperties({
      title: `${company.name} • Dossier d'Innovation & Opportunités`,
      subject: `Dossier d'opportunités et solutions stratégiques pour ${company.name}`,
      author: 'Certified Market',
      keywords: 'innovation, opportunites, digital crafts, reader, mode lecture',
      creator: 'Certified Market Executive E-Reader Engine'
    });
  } catch (e) {
    console.warn('[PDF Engine] setProperties note:', e);
  }

  // 2. setDisplayMode : 'fullwidth' (FitH = ajusté à la largeur d'écran), 'continuous' (OneColumn = défilement continu fluide)
  // et 'UseNone' (masque les volets de vignettes/panneaux latéraux pour maximiser l'espace de lecture).
  try {
    doc.setDisplayMode('fullwidth', 'continuous');
  } catch (e) {
    console.warn('[PDF Engine] setDisplayMode note:', e);
  }

  // 3. Injection explicite des ViewerPreferences standardisées PDF (ISO 32000-1) dans le catalogue PDF
  // FitWindow: true -> force le lecteur à adapter immédiatement la page aux dimensions de la fenêtre/écran
  // CenterWindow: true -> centre automatiquement le document dans le viewport
  // DisplayDocTitle: true -> affiche le titre clair du document plutôt que le nom de fichier technique
  // NonFullScreenPageMode: /UseNone -> garantit l'affichage propre sans panneaux intrusifs
  // PrintScaling: /AppDefault -> respecte la mise à l'échelle naturelle
  try {
    doc.internal.events.subscribe('putCatalog', function () {
      (doc.internal as any).write('/ViewerPreferences << /FitWindow true /CenterWindow true /DisplayDocTitle true /NonFullScreenPageMode /UseNone /PrintScaling /AppDefault >>');
    });
  } catch (e) {
    console.warn('[PDF Engine] ViewerPreferences subscription note:', e);
  }

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 12;
  const contentWidth = pageWidth - margin * 2;
  let currentY = margin;

  // Palette chromatique haute lisibilité (optimisée pour le confort visuel e-reader)
  const primaryBlue = [37, 99, 235];       // #2563EB
  const darkNavy = [15, 23, 42];           // #0F172A
  const textDark = [30, 41, 59];           // #1E293B (Texte principal haute lisibilité)
  const textMuted = [100, 116, 139];       // #64748B
  const slateLight = [248, 250, 252];      // #F8FAFC
  const borderLight = [203, 213, 225];     // #CBD5E1
  const softBlue = [238, 242, 255];        // #EEF2FF (Fond utilité produit)
  const borderBlue = [129, 140, 248];      // #818CF8
  const redAccent = [220, 38, 38];         // #DC2626
  const emeraldAccent = [5, 150, 105];     // #059669

  const activeDiscipline =
    customDiscipline ||
    skill?.name ||
    (isFr ? 'Métier digital / créatif' : 'Digital / creative craft');

  const clean = (value: unknown): string => {
    if (value === undefined || value === null || value === '') return '—';
    return String(value);
  };

  const join = (values?: string[]): string => (values && values.length ? values.join(' • ') : '—');

  // Découpe et affichage du texte avec interligne aéré de type liseuse
  const drawWrapped = (
    text: string,
    x: number,
    y: number,
    width: number,
    fontSize = 9,
    maxLines?: number,
    lineHeightFactor = 0.44
  ): number => {
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(clean(text), width);
    const visible = maxLines ? lines.slice(0, maxLines) : lines;
    doc.text(visible, x, y);
    return visible.length * (fontSize * lineHeightFactor);
  };

  // Pied de page présent sur toutes les pages avec le message de contact requis
  const addFooter = (pageNumber?: number, totalPagesCount?: number) => {
    const pageNum = pageNumber || (doc as any).internal?.getCurrentPageInfo?.()?.pageNumber || doc.getNumberOfPages();
    const totalPagesStr = totalPagesCount ? ` / ${totalPagesCount}` : '';

    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.setLineWidth(0.35);
    doc.line(margin, pageHeight - 16, pageWidth - margin, pageHeight - 16);

    // MESSAGE DE CONTACT OFFICIEL EN BAS DE PAGE (REQUIS EXPLICITEMENT)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(
      "Si vous êtes intéressé, Contactez le 690833412 ou nsekewangjeanchristophe@gmail.com",
      pageWidth / 2,
      pageHeight - 10.5,
      { align: 'center' }
    );

    // Métadonnées de lecture et pagination
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text('CERTIFIED MARKET • DOSSIER D’INNOVATION (MODE LECTURE)', margin, pageHeight - 5.5);
    doc.text(`Page ${pageNum}${totalPagesStr}`, pageWidth - margin, pageHeight - 5.5, { align: 'right' });
  };

  // En-tête courant en haut de page
  const addRunningHeader = () => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(
      isFr ? 'CERTIFIED-MARKET • MODE LISEUSE' : 'CERTIFIED-MARKET • E-READER VIEW',
      margin,
      9
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(
      `${company.name} • ${activeDiscipline}`,
      pageWidth - margin,
      9,
      { align: 'right' }
    );
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.setLineWidth(0.3);
    doc.line(margin, 11.5, pageWidth - margin, 11.5);
  };

  const checkPageBreak = (neededHeight: number) => {
    if (currentY + neededHeight > pageHeight - 20) {
      doc.addPage();
      currentY = margin + 6;
      addRunningHeader();
    }
  };

  const addSectionTitle = (title: string, subtitle?: string) => {
    checkPageBreak(subtitle ? 15 : 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
    doc.text(title, margin, currentY);
    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
      doc.text(subtitle, margin, currentY + 4.5);
      currentY += 5.5;
    }
    currentY += 6.5;
  };

  // Bloc d'information avec typographie aérée pour e-reader
  const addInfoBlock = (
    title: string,
    value: string,
    x: number,
    y: number,
    width: number,
    height: number,
    fill = slateLight,
    titleColor = primaryBlue,
    fontSize = 8.5
  ) => {
    doc.setFillColor(fill[0], fill[1], fill[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(x, y, width, height, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(titleColor[0], titleColor[1], titleColor[2]);
    doc.text(title, x + 3.5, y + 5.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    const maxLines = Math.max(2, Math.floor((height - 8) / 3.8));
    drawWrapped(value, x + 3.5, y + 10.5, width - 7, fontSize, maxLines, 0.44);
  };

  // =========================================================
  // PAGE 1 : COUVERTURE & VUE SYNTHÉTIQUE EXÉCUTIVE
  // =========================================================
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.rect(margin, currentY, contentWidth, 46, 'F');
  doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.rect(margin, currentY, 4, 46, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.text(
    isFr ? 'CERTIFIED-MARKET • DOSSIER D’INNOVATION (MODE LECTURE PLEIN ÉCRAN)' : 'CERTIFIED-MARKET • INNOVATION DOSSIER (FIT-SCREEN READER MODE)',
    margin + 8,
    currentY + 9
  );

  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text(company.name.toUpperCase(), margin + 8, currentY + 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    `${isFr ? 'Secteur' : 'Sector'} : ${company.sector_name || company.sector_id}   |   ${isFr ? 'Pays' : 'Country'} : ${company.country_name || company.country_id}`,
    margin + 8,
    currentY + 28
  );
  doc.text(
    `${isFr ? 'Métier digital sélectionné' : 'Selected digital craft'} : ${activeDiscipline}`,
    margin + 8,
    currentY + 35
  );
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.text(
    isFr ? 'FORMAT LISEUSE UNIFIÉ : CARACTÈRES AGRANDIS • DÉFILEMENT CONTINU PLEIN ÉCRAN' : 'UNIFIED E-READER FORMAT : ENLARGED FONTS • FULL-WIDTH CONTINUOUS FLOW',
    margin + 8,
    currentY + 41.5
  );
  currentY += 52;

  // Diagnostic de l'entreprise
  addSectionTitle(
    isFr ? '1. CADRE STRATÉGIQUE & GOULOT D’ÉTRANGLEMENT' : '1. STRATEGIC CONTEXT & OPERATIONAL BOTTLENECK'
  );

  const diagColW = (contentWidth - 4) / 2;
  addInfoBlock(
    isFr ? 'GOULOT OPÉRATIONNEL À RÉSOUDRE' : 'OPERATIONAL BOTTLENECK TO SOLVE',
    clean(company.problem_title || company.problem_key_title || company.problem_solved || 'Défi de mise à l’échelle et friction de performance'),
    margin,
    currentY,
    diagColW,
    27,
    [254, 242, 242],
    redAccent,
    8.5
  );
  addInfoBlock(
    isFr ? 'MANDAT & MISSION STRATÉGIQUE' : 'STRATEGIC MANDATE & MISSION',
    clean(company.mission_title || company.mission_key_title || 'Expansion et leadership technologique de marché'),
    margin + diagColW + 4,
    currentY,
    diagColW,
    27,
    [238, 242, 255],
    primaryBlue,
    8.5
  );
  currentY += 32;

  // Matrice synthétique des 7 concepts
  addSectionTitle(
    isFr ? '2. MATRICE COMPARATIVE DES 7 CONCEPTS' : '2. COMPARATIVE MATRIX OF THE 7 CONCEPTS',
    isFr ? 'Vue d’ensemble des solutions modélisées pour comparaison rapide' : 'High-level concept overview for rapid comparison'
  );

  const headers = [
    { label: '#', w: 8 },
    { label: isFr ? 'Concept & Typologie' : 'Concept & Typology', w: 56 },
    { label: isFr ? 'Goulot résolu' : 'Bottleneck solved', w: 45 },
    { label: isFr ? 'Angle métier' : 'Craft angle', w: 41 },
    { label: isFr ? 'Impact' : 'Impact', w: 18 },
    { label: isFr ? 'Faisab.' : 'Feas.', w: 18 }
  ];

  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.rect(margin, currentY, contentWidth, 8, 'F');
  let hx = margin;
  headers.forEach(h => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(255, 255, 255);
    doc.text(h.label, hx + (h.w > 20 ? 2.5 : h.w / 2), currentY + 5.2, { align: h.w > 20 ? 'left' : 'center' });
    hx += h.w;
  });
  currentY += 8;

  opportunities.forEach((opp, i) => {
    checkPageBreak(15);
    const rowH = 15;
    doc.setFillColor(i % 2 === 0 ? 255 : 248, i % 2 === 0 ? 255 : 250, i % 2 === 0 ? 255 : 252);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(margin, currentY, contentWidth, rowH, 'FD');
    let x = margin;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(String(i + 1), x + 4, currentY + 8.5, { align: 'center' });
    x += 8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
    drawWrapped(`${opp.name} (${opp.product_classification})`, x + 2, currentY + 4.5, 52, 7, 2, 0.42);
    x += 56;

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    drawWrapped(opp.how_it_solves_problem, x + 2, currentY + 4.5, 41, 6.5, 2, 0.42);
    x += 45;

    drawWrapped(opp.creative_skill_angle, x + 2, currentY + 4.5, 37, 6.5, 2, 0.42);
    x += 41;

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(`${opp.impact_potential}`, x + 9, currentY + 8.5, { align: 'center' });
    x += 18;

    doc.setTextColor(emeraldAccent[0], emeraldAccent[1], emeraldAccent[2]);
    doc.text(`${opp.feasibility_score}`, x + 9, currentY + 8.5, { align: 'center' });

    currentY += rowH;
  });

  // =========================================================
  // FICHES DÉTAILLÉES DES CONCEPTS (1 CONCEPT PAR PAGE EN MODE LECTURE)
  // =========================================================
  opportunities.forEach((opp, index) => {
    // Chaque concept commence sur sa propre page pour un confort maximal de lecture sur mobile et PC
    doc.addPage();
    currentY = margin + 6;
    addRunningHeader();

    // 1. Bandeau de titre du concept
    doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
    doc.rect(margin, currentY, contentWidth, 23, 'F');
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.rect(margin, currentY, 16, 23, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(255, 255, 255);
    doc.text(String(index + 1).padStart(2, '0'), margin + 8, currentY + 15, { align: 'center' });

    doc.setFontSize(11.5);
    doc.text(opp.name.toUpperCase(), margin + 20, currentY + 9);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(203, 213, 225);
    drawWrapped(
      `${opp.product_classification}   •   ${opp.category || 'Innovation Métier'}   •   ${opp.tagline}`,
      margin + 20,
      currentY + 16,
      contentWidth - 68,
      8,
      2,
      0.44
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(255, 255, 255);
    doc.text(
      `${opp.impact_potential} IMP • ${opp.innovation_score} INN`,
      pageWidth - margin - 3,
      currentY + 9,
      { align: 'right' }
    );
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(203, 213, 225);
    doc.text(
      `${opp.feasibility_score} ${isFr ? 'FAIS.' : 'FEAS.'}`,
      pageWidth - margin - 3,
      currentY + 16,
      { align: 'right' }
    );
    currentY += 27;

    // 2. UTILITÉ DIRECTE DU PRODUIT / SERVICE & RETOUR SUR INVESTISSEMENT (ROI CLIENT)
    const clientUtilityText = opp.client_utility || (isFr
      ? `Permet à ${company.name} d'éliminer le goulot "${opp.how_it_solves_problem}" tout en accélérant sa mission "${opp.how_it_supports_mission}". Génère des gains opérationnels mesurables, modernise les processus et garantit un retour sur investissement direct.`
      : `Enables ${company.name} to eliminate the bottleneck "${opp.how_it_solves_problem}" while fulfilling its mission "${opp.how_it_supports_mission}". Generates measurable operational gains, modernizes workflows, and guarantees direct ROI.`);

    addInfoBlock(
      isFr ? '★ UTILITÉ DU PRODUIT & RETOUR SUR INVESTISSEMENT (VALEUR AJOUTÉE & ROI CLIENT)' : '★ PRODUCT UTILITY & CLIENT ROI (DIRECT ADDED VALUE)',
      clientUtilityText,
      margin,
      currentY,
      contentWidth,
      27,
      softBlue,
      primaryBlue,
      9
    );
    currentY += 31;

    // 3. DESCRIPTION DÉTAILLÉE DU SERVICE ET DU PRODUIT PROPOSÉ
    const serviceDescriptionText = opp.visual_concept_description
      ? `${opp.visual_concept_description}\n\n${isFr ? 'Typologie délivrée :' : 'Delivered typology:'} ${opp.product_classification} (${opp.category || 'Innovation Métier'}) — ${opp.tagline}`
      : `${opp.product_classification} (${opp.category || 'Innovation Métier'}) — ${opp.tagline}`;

    addInfoBlock(
      isFr ? 'DESCRIPTION DU SERVICE & DU CONCEPT PROPOSÉ' : 'PROPOSED PRODUCT & SERVICE DESCRIPTION',
      serviceDescriptionText,
      margin,
      currentY,
      contentWidth,
      29,
      slateLight,
      darkNavy,
      8.5
    );
    currentY += 33;

    // 4. RÉSOLUTION DU GOULOT & ALIGNEMENT MISSION & ANGLE MÉTIER
    const threeColW = (contentWidth - 6) / 3;
    addInfoBlock(
      isFr ? 'GOULOT / PROBLÈME TRAITÉ' : 'BOTTLENECK ADDRESSED',
      opp.how_it_solves_problem,
      margin,
      currentY,
      threeColW,
      33,
      [254, 242, 242],
      redAccent,
      8
    );
    addInfoBlock(
      isFr ? 'ALIGNEMENT MISSION' : 'MISSION ALIGNMENT',
      opp.how_it_supports_mission,
      margin + threeColW + 3,
      currentY,
      threeColW,
      33,
      [238, 242, 255],
      primaryBlue,
      8
    );
    addInfoBlock(
      isFr ? 'ANGLE D’EXÉCUTION DU MÉTIER' : 'DIGITAL CRAFT ANGLE',
      opp.creative_skill_angle,
      margin + (threeColW + 3) * 2,
      currentY,
      threeColW,
      33,
      [240, 253, 250],
      emeraldAccent,
      8
    );
    currentY += 37;

    // 5. PUBLIC CIBLE & FONCTIONNALITÉS CLÉS
    const halfColW = (contentWidth - 4) / 2;
    addInfoBlock(
      isFr ? 'PUBLIC / UTILISATEURS CIBLES' : 'TARGET AUDIENCE / USERS',
      opp.target_audience,
      margin,
      currentY,
      halfColW,
      24,
      slateLight,
      darkNavy,
      8.5
    );
    addInfoBlock(
      isFr ? 'FONCTIONNALITÉS & COMPOSANTS CLÉS' : 'KEY FEATURES & COMPONENTS',
      join(opp.key_features),
      margin + halfColW + 4,
      currentY,
      halfColW,
      24,
      slateLight,
      darkNavy,
      8
    );
    currentY += 28;

    // 6. TÂCHES CRÉATIVES SPÉCIFIQUES & LIVRABLES CONCRETS
    if (opp.creative_tasks && opp.creative_tasks.length > 0) {
      checkPageBreak(35);
      addSectionTitle(
        isFr ? `TÂCHES CRÉATIVES DU MÉTIER (${activeDiscipline})` : `CREATIVE CRAFT TASKS (${activeDiscipline})`,
        isFr ? 'Livrables concrets, formats techniques et estimations' : 'Concrete deliverables, technical formats, and scopes'
      );

      opp.creative_tasks.forEach((task, taskIndex) => {
        checkPageBreak(22);
        const taskW = contentWidth;
        const taskH = 20;

        doc.setFillColor(taskIndex % 2 === 0 ? 255 : 248, 255, 255);
        doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
        doc.rect(margin, currentY, taskW, taskH, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
        doc.text(`${taskIndex + 1}. ${task.task_name}`, margin + 3.5, currentY + 5.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(textDark[0], textDark[1], textDark[2]);
        drawWrapped(task.trade_rationale || task.deliverable, margin + 3.5, currentY + 11, contentWidth - 70, 7.5, 2, 0.44);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
        doc.text(`${isFr ? 'Livrable' : 'Deliverable'} : ${clean(task.deliverable)}`, pageWidth - margin - 3.5, currentY + 6, { align: 'right' });
        doc.text(`${isFr ? 'Format' : 'Format'} : ${clean(task.format)}`, pageWidth - margin - 3.5, currentY + 11.5, { align: 'right' });
        if (task.estimated_hours) {
          doc.setFont('helvetica', 'normal');
          doc.text(`~${task.estimated_hours}h`, pageWidth - margin - 3.5, currentY + 16.5, { align: 'right' });
        }
        currentY += taskH + 2.5;
      });
    }

    // 7. DIRECTION VISUELLE & FAISABILITÉ
    checkPageBreak(30);
    addSectionTitle(
      isFr ? 'DIRECTION ESTHÉTIQUE & CLASSIFICATION' : 'AESTHETIC DIRECTION & CLASSIFICATION'
    );

    const vibeW = (contentWidth - 4) / 2;
    addInfoBlock(
      isFr ? 'DIRECTION VISUELLE & VIBE' : 'VISUAL DIRECTION & VIBE',
      opp.recommended_visual_vibe,
      margin,
      currentY,
      vibeW,
      23,
      [238, 242, 255],
      primaryBlue,
      8.5
    );
    addInfoBlock(
      isFr ? 'CLASSIFICATION DU LIVRABLE' : 'DELIVERABLE CLASSIFICATION',
      `${opp.product_classification} (${opp.category || 'Innovation Métier'})`,
      margin + vibeW + 4,
      currentY,
      vibeW,
      23,
      slateLight,
      darkNavy,
      8.5
    );
    currentY += 28;
  });

  // =========================================================
  // PAGE DE SYNTHÈSE FINALE & TRANSFORMATION EN BRIEF
  // =========================================================
  doc.addPage();
  currentY = margin + 8;
  addRunningHeader();

  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.rect(margin, currentY, contentWidth, 50, 'F');
  doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.rect(margin, currentY, 4, 50, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text(
    isFr ? 'SYNTHÈSE DU DOSSIER • DU CONCEPT AU BRIEF OPÉRATIONNEL' : 'DOSSIER SYNTHESIS • FROM CONCEPT TO OPERATIONAL BRIEF',
    margin + 8,
    currentY + 11
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  const finalText = isFr
    ? 'Chaque fiche relie explicitement l’entreprise cliente, son goulot d’étranglement, son secteur d’activité et la valeur ajoutée concrète du métier digital sélectionné. L’ensemble des 7 concepts présentés offre un éventail de solutions actionnables (produits tech, dispositifs physiques ou prestations spécialisées) prêtes à être déployées.\n\nPour transformer l’un de ces concepts en cahier des charges exécutif avec ventilation budgétaire, sélectionnez simplement l’opportunité dans l’application Certified Market.'
    : 'Each sheet directly links the enterprise, its operational bottleneck, sector context, and the tangible value added by the chosen digital craft. All 7 concepts provide deployment-ready solutions spanning tech products, physical hardware, and specialized services.\n\nTo transform any concept into an executive project brief with milestones and budget, simply select it inside Certified Market.';
  drawWrapped(finalText, margin + 8, currentY + 19, contentWidth - 16, 8.5, 6, 0.44);
  currentY += 58;

  // Contact Box finale
  doc.setFillColor(softBlue[0], softBlue[1], softBlue[2]);
  doc.setDrawColor(borderBlue[0], borderBlue[1], borderBlue[2]);
  doc.rect(margin, currentY, contentWidth, 28, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.text(
    isFr ? 'CONTACT & COLLABORATION' : 'CONTACT & COLLABORATION',
    margin + 6,
    currentY + 8
  );
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(
    "Si vous êtes intéressé, Contactez le 690833412 ou nsekewangjeanthristophe@gmail.com".replace("thristophe", "christophe"),
    margin + 6,
    currentY + 16
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
  doc.text(
    isFr
      ? 'Dossier certifié édité par Certified-Market • Téléchargement et lecture plein écran optimisés.'
      : 'Certified dossier issued by Certified-Market • Fullscreen continuous reading enabled.',
    margin + 6,
    currentY + 22.5
  );

  // APPLICATION DU PIED DE PAGE SUR TOUTES LES PAGES AVEC NUMÉROTATION EXACTE
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    addFooter(p, totalPages);
  }

  const cleanCompName = company.name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
  const filename = `certified_innovation_dossier_${cleanCompName}_${Date.now()}.pdf`;

  // Génération du blob URL pour le mode liseuse plein écran in-app
  const blobUrl = String(doc.output('bloburl'));

  // Déclenche le téléchargement du fichier PDF
  doc.save(filename);

  return { doc, blobUrl, filename };
}
