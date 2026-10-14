import React from 'react';
import { useApp } from '../context/AppContext.js';
import { ExternalLink } from 'lucide-react';

export const PartnerSchoolsSection: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language } = useApp();
  const isFr = language === 'fr';

  const partners = [
    {
      id: 'school-eagle',
      title: 'Eagle Sound School',
      url: 'https://eagle-sound-school.vercel.app/',
      role: isFr ? 'École de Son & Audio' : 'Sound & Audio School',
      description: isFr
        ? "Formation d'excellence aux métiers sonores et de création, mixage, sound design et production musicale."
        : "Sound design and creative industry training, audio engineering, and music production."
    },
    {
      id: 'school-wrld',
      title: 'WRLD Image School',
      url: 'https://wrld-image-school.vercel.app/',
      role: isFr ? 'École d’Image & 3D' : 'Visual Arts & 3D School',
      description: isFr
        ? "Direction artistique, imagerie numérique, identité visuelle et design contemporain."
        : "Art direction, digital imaging, visual identity, and contemporary design."
    },
    {
      id: 'eco-industrial-3d',
      title: isFr ? 'Industrie Écologique & CAO' : 'Ecological Industry & CAD/CAM',
      url: 'https://heroes-azure-two.vercel.app/',
      role: isFr ? 'Ingénierie 3D Zéro Déchet' : 'Zero-Waste 3D CAD',
      description: isFr
        ? "Ingénierie de conception numérique industrielle, éco-conception et fabrication additive 3D zéro déchet."
        : "Digital industrial design, eco-engineering, and zero-waste 3D additive manufacturing."
    },
    {
      id: 'eco-gaming-studio',
      title: 'Certified Gaming Studio',
      url: 'https://certified-gaming.vercel.app/',
      role: isFr ? 'Studio & École Jeu Vidéo' : 'Game Studio & Academy',
      description: isFr
        ? "Création et production de jeux vidéo, univers virtuels interactifs et divertissement numérique."
        : "Video game creation, interactive virtual worlds, and digital entertainment engineering."
    },
    {
      id: 'partner-certi-protect',
      title: 'Certi Protect',
      url: 'https://certi-protect.vercel.app/',
      role: isFr ? 'Protection Droit d’Auteur' : 'Copyright & IP Protection',
      description: isFr
        ? "Protection juridique, certification de droits d'auteur, brevets d'actifs créatifs et cyber-sécurisation."
        : "Legal copyright protection, intellectual property certification, and creative asset cyber-security."
    },
    {
      id: 'partner-mark-devops',
      title: 'Mark DevOps',
      url: 'https://mark-devops.vercel.app/',
      role: isFr ? 'Infrastructure Cloud & CI/CD' : 'DevOps & Cloud Infra',
      description: isFr
        ? "Infrastructure cloud DevOps, automatisation CI/CD, déploiements scalables et supervision d'architectures."
        : "DevOps cloud infrastructure, CI/CD automation, scalable deployments, and system architecture monitoring."
    },
    {
      id: 'partner-thangs',
      title: 'Thangs 3D',
      url: 'https://thangs.com/',
      role: isFr ? 'Sourcing Géométrique 3D' : '3D Geometric Sourcing',
      description: isFr
        ? "Plateforme mondiale et communauté de modèles 3D géométriques, impression 3D et collaboration CAO."
        : "Global 3D community platform, geometric model search, 3D printing, and CAD collaboration."
    },
    {
      id: 'partner-say-no-to-addictions',
      title: 'Say No To Addictions',
      url: 'https://say-no-to-addictions.base44.app/',
      role: isFr ? 'Santé Mentale & Nomadisme' : 'Mental Wellness & Nomadism',
      description: isFr
        ? "Plateforme d'accompagnement, prévention des addictions, soutien communautaire et bien-être mental."
        : "Support platform for addiction prevention, recovery resources, community help, and mental wellness."
    },
    {
      id: 'partner-octree-gamedev',
      title: 'Octree',
      url: 'https://octree.ai.studio/',
      role: isFr ? 'Projet de Jeu Vidéo Officiel' : 'Official Video Game Project',
      description: isFr
        ? "Octree est le projet de jeu vidéo officiel de la marque créative CERTIFIED, un univers interactif développé autour de la création de mondes, de personnages et d’expériences vidéoludiques."
        : "Octree is the official video game project of the CERTIFIED creative brand, an interactive universe built around world, character, and video game experience creation."
    },
    {
      id: 'partner-meta-ai',
      title: 'Meta.AI',
      url: 'https://www.meta.ai/',
      role: isFr ? 'IA de Recherche & Idéation' : 'AI Research & Ideation',
      description: isFr
        ? "Partenaire d'intelligence artificielle pour l'assistance à l'idéation, le diagnostic d'entreprises et les modèles multimodaux."
        : "AI research partner for assisted ideation, rapid enterprise diagnostics, and multimodal creative workflows."
    },
    {
      id: 'partner-domestika',
      title: 'Domestika',
      url: 'https://www.domestika.org/',
      role: isFr ? 'Communauté & Cours Créatifs' : 'Creative Learning Community',
      description: isFr
        ? "Communauté mondiale et cours créatifs de référence : illustration, design graphique, artisanat, animation 3D et projets pratiques."
        : "Leading international creative community and practical courses: illustration, design, craft, 3D animation, and hands-on projects."
    },
    {
      id: 'partner-processing',
      title: 'Processing Foundation',
      url: 'https://processing.org/',
      role: isFr ? 'Art Génératif & Creative Coding' : 'Generative Art & Creative Coding',
      description: isFr
        ? "Environnement et langage de référence mondiale pour les arts visuels numériques, la programmation créative, le design génératif et l'interactivité."
        : "Flexible software sketchbook and language for learning how to code within the visual arts, generative design, and interactive media."
    }
  ];

  return (
    <div
      id="section-partners-footer"
      className={`border-t border-[#E2E8F0] pt-6 pb-2 font-mono ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] uppercase tracking-widest text-[#94A3B8] font-bold">
          {isFr ? 'Partenaires & Écosystème Associé' : 'Partners & Associated Ecosystem'}
        </span>
        <span className="text-[9px] text-[#94A3B8] tracking-wider uppercase font-semibold">
          {partners.length} {isFr ? 'liens vérifiés' : 'verified links'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {partners.map(partner => (
          <a
            key={partner.id}
            id={`link-partner-${partner.id}`}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-3 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] hover:border-[#2563EB] transition-colors"
          >
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-[9px] font-black uppercase px-1.5 py-0.5 bg-white border border-[#CBD5E1] text-[#2563EB]">
                {partner.role}
              </span>
              <ExternalLink className="w-3 h-3 text-[#94A3B8] group-hover:text-[#2563EB] shrink-0 transition-colors" />
            </div>
            <h4 className="font-bold text-xs text-[#0F172A] group-hover:text-[#2563EB] truncate transition-colors mt-1">
              {partner.title}
            </h4>
            <p className="text-[10px] text-[#64748B] leading-snug line-clamp-2 mt-1">
              {partner.description}
            </p>
            <div className="mt-2 text-[9px] text-[#2563EB] font-bold uppercase flex items-center gap-1 group-hover:underline">
              <span>{isFr ? 'Visiter le site officiel' : 'Visit official website'}</span>
              <span>→</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

