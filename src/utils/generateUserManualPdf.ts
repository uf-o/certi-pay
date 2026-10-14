import { jsPDF } from 'jspdf';

export function generateUserManualPdf(lang: 'fr' | 'en' = 'fr'): void {
  const isFr = lang === 'fr';
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 14;
  const contentWidth = pageWidth - margin * 2; // 182mm
  let currentY = margin;

  // Exact Brand Color Palette
  const primaryBlue = [37, 99, 235]; // #2563EB
  const darkNavy = [15, 23, 42]; // #0F172A
  const slateDark = [51, 65, 85]; // #334155
  const slateMuted = [100, 116, 139]; // #64748B
  const slateLight = [248, 250, 252]; // #F8FAFC
  const borderLight = [226, 232, 240]; // #E2E8F0
  const emeraldAccent = [4, 120, 87]; // #047857

  const checkPageBreak = (neededHeight: number) => {
    if (currentY + neededHeight > pageHeight - 18) {
      addFooter();
      doc.addPage();
      currentY = margin + 8;
      addRunningHeader();
    }
  };

  const addRunningHeader = () => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(
      isFr ? 'CERTIFIED PROTOCOL • MANUEL D\'UTILISATION OFFICIEL' : 'CERTIFIED PROTOCOL • OFFICIAL USER MANUAL',
      margin,
      10
    );

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(slateMuted[0], slateMuted[1], slateMuted[2]);
    doc.text(
      isFr ? 'RÈGLEMENT 0% FRAIS • CESSION PI' : '0% FEE SETTLEMENT • IP TRANSFER',
      pageWidth - margin,
      10,
      { align: 'right' }
    );

    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.setLineWidth(0.3);
    doc.line(margin, 12, pageWidth - margin, 12);
  };

  const addFooter = () => {
    const pageNum = doc.getNumberOfPages();
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text('CERTIFIED MARKETPLACE ESCROW • IMMUTABLE AUDIT TRAIL', margin, pageHeight - 7);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(slateMuted[0], slateMuted[1], slateMuted[2]);
    doc.text(
      `Page ${pageNum}`,
      pageWidth - margin,
      pageHeight - 7,
      { align: 'right' }
    );
  };

  // ==========================================
  // PAGE 1: HEADER & BANNER
  // ==========================================

  // Top Dark Banner
  doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.rect(margin, currentY, contentWidth, 38, 'F');

  // Blue accent left stripe
  doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.rect(margin, currentY, 3.5, 38, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.text(
    isFr ? 'DOCUMENTATION OFFICIELLE DE RÉFÉRENCE • VERSION 2.4' : 'OFFICIAL REFERENCE DOCUMENTATION • VERSION 2.4',
    margin + 7,
    currentY + 8
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(
    isFr ? 'MANUEL D\'UTILISATION PROTOCOLE CERTIFIED' : 'CERTIFIED PROTOCOL USER MANUAL',
    margin + 7,
    currentY + 18
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    isFr ? 'Guide Opérationnel du Market, Post Studio, Pay Hub et Cession de Propriété Intellectuelle' : 'Operational Guide to Market, Post Studio, Pay Hub and Intellectual Property Assignment',
    margin + 7,
    currentY + 26
  );

  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  const releaseDate = new Date().toLocaleDateString(isFr ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  doc.text(
    `${isFr ? 'Édité le :' : 'Published on:'} ${releaseDate}  |  ${isFr ? 'Garantie :' : 'Guarantee:'} 0.00% FRAIS PROTOCLAIRES • DÉBIT CENTRALISÉ ACID`,
    margin + 7,
    currentY + 33
  );

  currentY += 44;

  // Section: Core Principles
  doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.rect(margin, currentY, contentWidth, 26, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(
    isFr ? '1. PRINCIPES FONDAMENTAUX & ARCHITECTURE' : '1. CORE PRINCIPLES & ARCHITECTURE',
    margin + 4,
    currentY + 6
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  const introP1 = isFr
    ? 'Certified connecte les créatifs aux entreprises de 195 pays et 20+ secteurs. Trois règles clés gouvernent la plateforme :'
    : 'Certified connects creative professionals with enterprises across 195 countries and 20+ sectors. Three immutable rules govern the protocol:';
  doc.text(introP1, margin + 4, currentY + 11);

  const bullet1 = isFr
    ? '• 0.00% de Frais de Transaction : 100% de la valeur des honoraires est versée au créateur sans commission.'
    : '• 0.00% Transaction Fees: 100% of agreed fees are transferred directly to creators with zero commission.';
  const bullet2 = isFr
    ? '• Débit Centralisé Superadmin : Tous les règlements sont compensés par le compte central de Certified.'
    : '• Central Superadmin Debit: All settlements are debited from the central account of Certified.';
  const bullet3 = isFr
    ? '• Cession de Propriété Intellectuelle (PI) : Le déblocage du paiement transfère l\'exploitation et scelle la facture FAC-PI-...'
    : '• Intellectual Property (IP) Transfer: Claiming payout assigns IP and seals official SHA-256 invoice FAC-PI-...';

  doc.text(bullet1, margin + 4, currentY + 15.5);
  doc.text(bullet2, margin + 4, currentY + 19.5);
  doc.text(bullet3, margin + 4, currentY + 23.5);

  currentY += 31;

  // Section: The 5 Market Steps
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(
    isFr ? '2. LE TUNNEL MARKET EN 5 ÉTAPES (WORKFLOW COMPLET)' : '2. THE 5-STEP MARKET WORKFLOW (COMPLETE GUIDE)',
    margin,
    currentY
  );

  currentY += 5;

  const steps = isFr ? [
    {
      num: '01',
      title: 'RECHERCHE & DÉCOUVERTE D\'ENTREPRISES',
      desc: 'Filtrez parmi 195 pays souverains et 20+ secteurs industriels. Consultez le profil complet de l\'entreprise : son goulot d\'étranglement stratégique, son mandat de mission et les opportunités associées. Cliquez sur « Sélectionner cette Entreprise & Générer les Idées » pour initialiser le brief.'
    },
    {
      num: '02',
      title: 'GÉNÉRATEUR D\'IDÉES (7 CONCEPTS) & EXPORT PDF',
      desc: 'Sélectionnez un métier digital parmi les 91 métiers digitaux ou saisissez une discipline sur-mesure. Le système génère 7 opportunités distinctes. Cliquez sur « Télécharger les Idées (PDF) » pour obtenir le dossier complet imprimable d\'aide à la décision avant de choisir votre mission.'
    },
    {
      num: '03',
      title: 'CAHIER DES CHARGES & LIVRABLES DÉTAILLÉS',
      desc: 'Consultez les objectifs quantifiables, la matrice des jalons de production et les spécifications techniques. Le montant du séquestre financier est verrouillé. Cliquez sur « Valider le Cahier des Charges & Passer au Studio ».'
    },
    {
      num: '04',
      title: 'POST STUDIO (DIFFUSION RÉSEAUX X / TWITTER)',
      desc: 'Prévisualisez et ajustez le message promotionnel officiel du projet en mode Clair ou Sombre. Le texte est optimisé avec hashtags et signature cryptographique. Publiez directement sur X puis cliquez sur « Finaliser les Livrables & Débloquer le Paiement ».'
    },
    {
      num: '05',
      title: 'RÈGLEMENT DU PROJET & VERSEMENT CRÉATEUR (0% FRAIS)',
      desc: 'Sélectionnez votre devise de règlement (USD, EUR, XAF/FCFA, CTR, GBP, CHF). Cliquez sur « RÉCLAMER LE PAIEMENT SANS FRAIS ». Le transfert ACID instantané est exécuté depuis le compte de Certified et la facture officielle scellée est consultable et imprimable.'
    }
  ] : [
    {
      num: '01',
      title: 'ENTERPRISE SEARCH & DISCOVERY',
      desc: 'Filter across 195 sovereign nations and 20+ industry sectors. Review the complete enterprise profile: identified bottleneck, strategic mission mandate, and associated opportunities. Click "Select this Enterprise & Generate Ideas" to proceed.'
    },
    {
      num: '02',
      title: 'IDEA GENERATOR (7 CONCEPTS) & PDF EXPORT',
      desc: 'Select a digital craft from the 91 digital skills or specify a custom discipline. The engine generates 7 distinct concepts. Click "Download Ideas (PDF)" to obtain the printable decision-making dossier before selecting your preferred mission.'
    },
    {
      num: '03',
      title: 'PROJECT SPECIFICATIONS & GUARANTEED ESCROW',
      desc: 'Review quantifiable objectives, modular milestone breakdown, and technical requirements. Escrow funds are locked. Click "Validate Project Brief & Proceed to Studio".'
    },
    {
      num: '04',
      title: 'POST STUDIO (X / TWITTER DISTRIBUTION)',
      desc: 'Preview and fine-tune the official project showcase post in Light or Dark mode. Content is tailored with hashtags and cryptographic signing. Post directly to X and click "Finalize Deliverables & Unlock Settlement".'
    },
    {
      num: '05',
      title: 'PROJECT SETTLEMENT & CREATOR PAYOUT (0% FEES)',
      desc: 'Choose your settlement currency (USD, EUR, XAF, CTR, GBP, CHF). Click "CLAIM 0% FEE PAYOUT". Funds are instantly debited from Certified\'s account, and the official sealed invoice is immediately viewable and printable.'
    }
  ];

  steps.forEach((step, idx) => {
    checkPageBreak(24);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(margin, currentY, contentWidth, 21, 'FD');

    // Number tag
    doc.setFillColor(darkNavy[0], darkNavy[1], darkNavy[2]);
    doc.rect(margin, currentY, 12, 21, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(step.num, margin + 6, currentY + 12, { align: 'center' });

    // Step Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(`ÉTAPE ${step.num} : ${step.title}`, margin + 15, currentY + 5.5);

    // Step Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    const splitDesc = doc.splitTextToSize(step.desc, contentWidth - 18);
    doc.text(splitDesc.slice(0, 3), margin + 15, currentY + 10.5);

    currentY += 24;
  });

  // ==========================================
  // PAGE 2: PAY HUB & ADMINISTRATIVE TOOLS
  // ==========================================
  checkPageBreak(50);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(
    isFr ? '3. LE PAY HUB & OPÉRATIONS FINANCIÈRES MULTI-DEVISES' : '3. PAY HUB & MULTI-CURRENCY FINANCIAL OPERATIONS',
    margin,
    currentY
  );

  currentY += 5;

  const payFeatures = isFr ? [
    { title: 'CONVERSION INSTANTANÉE (SWAP FX & CTR)', desc: 'Convertissez instantanément vos points natifs CTR et vos devises fiat (USD, EUR, GBP) au taux protocolaire garanti avec 0.00% de frais de change.' },
    { title: 'VIREMENT DIRECT DE PAIR À PAIR (P2P)', desc: 'Transférez des fonds en moins de 15ms vers n\'importe quel créateur en saisissant son nom d\'utilisateur @username ou son code identifiant unique CR-XXXX.' },
    { title: 'RECEVOIR & CARTE D\'IDENTITÉ NUMÉRIQUE', desc: 'Affichez votre QR Code Certified unique pour recevoir des paiements instantanés et partagez vos coordonnées certifiées.' },
    { title: 'GRAND LIVRE IMMUABLE & FACTURATION CERTIFIÉE', desc: 'Consultez l\'historique intégral des transactions avec hachage SHA-256 inaltérable. Visualisez et imprimez chaque reçu et facture légale.' }
  ] : [
    { title: 'INSTANT SWAP (FX & CTR CONVERSION)', desc: 'Convert native CTR points and fiat currencies (USD, EUR, GBP) instantly at guaranteed protocol rates with 0.00% exchange fees.' },
    { title: 'DIRECT PEER-TO-PEER (P2P) TRANSFERS', desc: 'Transfer funds in under 15ms to any creator by entering their @username or unique identifier code CR-XXXX.' },
    { title: 'RECEIVE & DIGITAL IDENTITY CARD', desc: 'Display your unique Certified QR Code to receive instant transfers and share verified profile credentials.' },
    { title: 'IMMUTABLE LEDGER & CERTIFIED INVOICING', desc: 'Inspect full transaction history with SHA-256 tamper-proof audit trail. View and print legal tax invoices and receipts.' }
  ];

  const colW = (contentWidth - 3) / 2;
  payFeatures.forEach((feat, idx) => {
    const isRight = idx % 2 === 1;
    const fx = margin + (isRight ? colW + 3 : 0);
    const fy = currentY + (Math.floor(idx / 2) * 23);

    doc.setFillColor(slateLight[0], slateLight[1], slateLight[2]);
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.rect(fx, fy, colW, 20, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.text(feat.title, fx + 3, fy + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.3);
    doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
    const splitTxt = doc.splitTextToSize(feat.desc, colW - 6);
    doc.text(splitTxt.slice(0, 3), fx + 3, fy + 9.5);
  });

  currentY += 50;

  // Section 4: Administration & Export Excel
  checkPageBreak(35);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(
    isFr ? '4. ADMINISTRATION DU CATALOGUE & EXPORT EXCEL' : '4. CATALOG ADMINISTRATION & EXCEL WORKBOOK EXPORT',
    margin,
    currentY
  );

  currentY += 5;

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.rect(margin, currentY, contentWidth, 24, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(darkNavy[0], darkNavy[1], darkNavy[2]);
  doc.text(
    isFr ? 'GÉNÉRATEUR DE CHAÎNE D\'OPPORTUNITÉS (100 & 1000 LIGNES) :' : 'OPPORTUNITY CHAIN GENERATOR (100 & 1000 ROWS):',
    margin + 4,
    currentY + 5.5
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
  const adminP1 = isFr
    ? 'Via la modale Admin (icône Base de Données), générez une base complète respectant la hiérarchie stricte :'
    : 'Through the Admin modal (Database icon), generate complete relational data following strict hierarchy:';
  doc.text(adminP1, margin + 4, currentY + 10.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.3);
  doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
  doc.text(
    'SECTORS → COUNTRIES → COMPANIES → MISSIONS → PROBLEMS → CREATIVE_SKILLS → OPPORTUNITIES',
    margin + 4,
    currentY + 15
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(emeraldAccent[0], emeraldAccent[1], emeraldAccent[2]);
  doc.text(
    isFr ? '✓ Export Excel .xlsx multi-onglets complet disponible avec rapport de validation d\'intégrité à 100%.' : '✓ Full multi-sheet Excel .xlsx export available with 100% catalog integrity validation report.',
    margin + 4,
    currentY + 19.5
  );

  currentY += 28;

  // Add footer to all pages
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    addFooter();
  }

  // Save document
  const fileName = isFr ? `manuel_utilisation_certified_fr_${Date.now()}.pdf` : `certified_user_manual_en_${Date.now()}.pdf`;
  doc.save(fileName);
}
