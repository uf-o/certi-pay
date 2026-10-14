import { Sector } from '../types.js';

export const SECTORS_DATA: Sector[] = [
  // --- SECTEUR PRIMAIRE (5) ---
  {
    id: 'sec_prim_agri',
    name: 'Agriculture, Livestock & Farming',
    description: 'Traditional & industrial crop farming, regenerative soil management, animal husbandry, and agricultural cooperatives.',
    sector_group: 'Secteur primaire',
    slug: 'agriculture-livestock-farming',
    tags: ['Agriculture', 'Livestock', 'Farming', 'Regenerative', 'Agronomy'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_prim_agritech',
    name: 'AgriTech & Precision Agriculture',
    description: 'Autonomous farm robotics, drone crop spectral imaging, sensor-driven irrigation, and cellular biology.',
    sector_group: 'Secteur primaire',
    slug: 'agritech-precision-agriculture',
    tags: ['AgriTech', 'Drones', 'Precision Farming', 'Sensors', 'Hydroponics'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_prim_fish',
    name: 'Fisheries, Aquaculture & Marine Biotech',
    description: 'Offshore ocean aquaculture, sustainable wild fisheries, seaweed harvesting, and marine bioactive extraction.',
    sector_group: 'Secteur primaire',
    slug: 'fisheries-aquaculture-marine-biotech',
    tags: ['Fisheries', 'Aquaculture', 'Marine', 'Blue Economy', 'Algae'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_prim_forest',
    name: 'Forestry & Sustainable Timber',
    description: 'Certified forest stewardship, mass-timber harvest management, reforestation telemetry, and bio-char production.',
    sector_group: 'Secteur primaire',
    slug: 'forestry-sustainable-timber',
    tags: ['Forestry', 'Timber', 'Carbon Credits', 'Silviculture', 'Mass Timber'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_prim_mining',
    name: 'Mining, Mineral Extraction & Rare Earth Elements',
    description: 'Sustainable lithium & rare earth refining, deep subterranean sensing, ethical mineral provenance, and tailings valorization.',
    sector_group: 'Secteur primaire',
    slug: 'mining-mineral-extraction-rare-earths',
    tags: ['Mining', 'Rare Earths', 'Lithium', 'Critical Minerals', 'Refining'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },

  // --- SECTEUR SECONDAIRE (15) ---
  {
    id: 'sec_sec_aero',
    name: 'Aeronautics, Aerospace, Drones & Propulsion Systems',
    description: 'Orbital satellite launch systems, supersonic commercial aircraft, eVTOL urban air mobility, and rocket propulsion.',
    sector_group: 'Secteur secondaire',
    slug: 'aeronautics-aerospace-drones-propulsion',
    tags: ['Aerospace', 'eVTOL', 'Propulsion', 'Satellites', 'Drones'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_defense',
    name: 'Defense, Armament & Security Systems',
    description: 'Sovereign defense infrastructure, electronic countermeasures, tactical optics, armored mobility, and strategic hardware.',
    sector_group: 'Secteur secondaire',
    slug: 'defense-armament-security-systems',
    tags: ['Defense', 'Security', 'Tactical', 'Countermeasures', 'Sovereignty'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_naval',
    name: 'Naval, Maritime Engineering & Submarines',
    description: 'Deep-sea exploration submersibles, zero-emission hydrogen cargo ships, naval defense, and autonomous surface vessels.',
    sector_group: 'Secteur secondaire',
    slug: 'naval-maritime-engineering-submarines',
    tags: ['Naval', 'Maritime', 'Submarines', 'Vessels', 'Hydrodynamics'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_auto',
    name: 'Automotive, Autonomous Vehicles & EV Mobility',
    description: 'Electric passenger vehicles, solid-state battery packs, autonomous drive neural computers, and chassis engineering.',
    sector_group: 'Secteur secondaire',
    slug: 'automotive-autonomous-vehicles-ev',
    tags: ['EV', 'Autonomous', 'Automotive', 'Mobility', 'Battery'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_rail',
    name: 'Railways, High-Speed Trains & Hyperloop',
    description: 'Magnetic levitation trains, high-speed rail networks, vacuum hyperloop infrastructure, and automated signaling.',
    sector_group: 'Secteur secondaire',
    slug: 'railways-high-speed-trains-hyperloop',
    tags: ['Rail', 'High-Speed', 'Hyperloop', 'Maglev', 'Transit'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_robotics',
    name: 'Robotics, Mechatronics & Industrial Automation',
    description: 'Bipedal humanoid robots, high-speed pick-and-place arms, cobots, micro-actuators, and industrial precision lines.',
    sector_group: 'Secteur secondaire',
    slug: 'robotics-mechatronics-industrial-automation',
    tags: ['Robotics', 'Mechatronics', 'Automation', 'Actuators', 'Cobots'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_medtech',
    name: 'Medical Devices, MedTech & Bionic Prosthetics',
    description: 'Neural bionic limbs, robotic surgical suites, MRI superconducting scanners, and implantable biosensors.',
    sector_group: 'Secteur secondaire',
    slug: 'medical-devices-medtech-bionics',
    tags: ['MedTech', 'Bionics', 'Prosthetics', 'Diagnostics', 'Surgery'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_semi',
    name: 'Semiconductors, Microelectronics & Nanotechnology',
    description: 'EUV photolithography wafer fabrication, photonic chips, neuromorphic processors, and carbon nanotube logic gates.',
    sector_group: 'Secteur secondaire',
    slug: 'semiconductors-microelectronics-nanotechnology',
    tags: ['Semiconductors', 'Chips', 'Nanotech', 'Silicon', 'Photolithography'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_heavy',
    name: 'Heavy Manufacturing, Machine Tools & Metallurgy',
    description: '5-axis CNC machining, titanium additive manufacturing, blast furnaces, advanced metallurgy, and forging presses.',
    sector_group: 'Secteur secondaire',
    slug: 'heavy-manufacturing-machine-tools-metallurgy',
    tags: ['Machining', 'CNC', 'Metallurgy', 'Forging', 'Titanium'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_agrifood',
    name: 'Agrifood Processing & Advanced Nutrition',
    description: 'Precision fermentation protein synthesis, cryogenic food preservation, micro-encapsulated nutrients, and smart packaging.',
    sector_group: 'Secteur secondaire',
    slug: 'agrifood-processing-advanced-nutrition',
    tags: ['Agrifood', 'Nutrition', 'Fermentation', 'FoodTech', 'Processing'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_civil',
    name: 'Civil Engineering, Construction & Smart Infrastructure',
    description: 'Mass-timber skyscrapers, self-healing concrete highways, seismic damping systems, and smart city sensor grids.',
    sector_group: 'Secteur secondaire',
    slug: 'civil-engineering-construction-smart-infrastructure',
    tags: ['Civil Engineering', 'Smart City', 'Construction', 'Infrastructure', 'BIM'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_energy',
    name: 'Energy, SMR Nuclear, Electricity, Water & Clean Gas',
    description: 'Small Modular Nuclear Reactors (SMR), green hydrogen electrolyzers, grid-scale battery storage, and desalination plants.',
    sector_group: 'Secteur secondaire',
    slug: 'energy-smr-nuclear-electricity-water-gas',
    tags: ['SMR', 'Nuclear', 'Clean Energy', 'Hydrogen', 'Desalination'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_chem',
    name: 'Fine Chemistry, Advanced Materials & Carbon/Titanium Composites',
    description: 'Graphene aerogels, self-assembling polymers, carbon-fiber resin matrices, and specialty pharmaceutical reagents.',
    sector_group: 'Secteur secondaire',
    slug: 'fine-chemistry-advanced-materials-composites',
    tags: ['Composites', 'Chemistry', 'Carbon Fiber', 'Polymers', 'Graphene'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_horology',
    name: 'Precision Horology & High-End Micro-Mechanics',
    description: 'Haute horlogerie tourbillon calibers, silicon hairspring escapements, microscopic jewel bearings, and chronometric testing.',
    sector_group: 'Secteur secondaire',
    slug: 'precision-horology-high-end-micro-mechanics',
    tags: ['Horology', 'Watches', 'Micro-Mechanics', 'Tourbillon', 'Precision'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_sec_craft',
    name: 'Artisanal Craftsmanship & Fine Instrument Making',
    description: 'Master lutherie string instruments, bespoke maroquinerie leatherwork, hand-forged damascus metallurgy, and glass art.',
    sector_group: 'Secteur secondaire',
    slug: 'artisanal-craftsmanship-fine-instrument-making',
    tags: ['Craftsmanship', 'Lutherie', 'Atelier', 'Leatherwork', 'Heritage'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },

  // --- SECTEUR TERTIAIRE (10) ---
  {
    id: 'sec_tert_aviation',
    name: 'Commercial Aviation, NewSpace Transport & Freight Logistics',
    description: 'Global airline operations, commercial air cargo networks, suborbital transport, and multimodal container ports.',
    sector_group: 'Secteur tertiaire',
    slug: 'commercial-aviation-newspace-freight-logistics',
    tags: ['Aviation', 'Logistics', 'Freight', 'Transport', 'Cargo'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_retail',
    name: 'Wholesale & Retail Commerce',
    description: 'Omnichannel consumer retail, global supply chain fulfillment, department store flagship curation, and wholesale depots.',
    sector_group: 'Secteur tertiaire',
    slug: 'wholesale-retail-commerce',
    tags: ['Retail', 'Commerce', 'Wholesale', 'Omnichannel', 'Distribution'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_hospitality',
    name: 'Hospitality, Tourism & Experiential Services',
    description: 'Luxury hotel destinations, Michelin-starred gastronomy, eco-tourism resorts, and curated experiential travel.',
    sector_group: 'Secteur tertiaire',
    slug: 'hospitality-tourism-experiential-services',
    tags: ['Hospitality', 'Tourism', 'Luxury', 'Travel', 'Gastronomy'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_fintech',
    name: 'Banking, Fintech & Insurance',
    description: 'Commercial & investment banking, decentralized payment rails, algorithmic trading, underwriting, and treasury liquidity.',
    sector_group: 'Secteur tertiaire',
    slug: 'banking-fintech-insurance',
    tags: ['Fintech', 'Banking', 'Insurance', 'Liquidity', 'Payment Rails'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_healthcare',
    name: 'Healthcare, Hospitals & Social Impact Action',
    description: 'Tertiary medical centers, telemedicine networks, humanitarian medical logistics, and psychiatric wellness institutes.',
    sector_group: 'Secteur tertiaire',
    slug: 'healthcare-hospitals-social-impact',
    tags: ['Healthcare', 'Hospitals', 'Telemedicine', 'Social Impact', 'Clinical'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_education',
    name: 'Education, EdTech & Public Administration',
    description: 'Higher education research universities, immersive STEM learning platforms, and digital public sector registries.',
    sector_group: 'Secteur tertiaire',
    slug: 'education-edtech-public-administration',
    tags: ['Education', 'EdTech', 'Universities', 'Public Sector', 'Learning'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_law',
    name: 'Law & Justice / LegalTech',
    description: 'International arbitration tribunals, algorithmic contract verification, patent registry architecture, and compliance suites.',
    sector_group: 'Secteur tertiaire',
    slug: 'law-justice-legaltech',
    tags: ['LegalTech', 'Law', 'Justice', 'Contracts', 'Arbitration'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_civic',
    name: 'Politics & Public Affairs / CivicTech',
    description: 'Democratic deliberation platforms, transparent citizen voting infrastructure, sovereign policy analytics, and municipal engagement.',
    sector_group: 'Secteur tertiaire',
    slug: 'politics-public-affairs-civictech',
    tags: ['CivicTech', 'Policy', 'Public Affairs', 'Democracy', 'Governance'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_civildef',
    name: 'Civil Defense & Public Safety Protection',
    description: 'Emergency disaster response coordination, fire and rescue tactical command, flood telemetry, and national safety alerts.',
    sector_group: 'Secteur tertiaire',
    slug: 'civil-defense-public-safety-protection',
    tags: ['Public Safety', 'Disaster Response', 'Civil Defense', 'Emergency', 'Rescue'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_tert_vip',
    name: 'VIP Close Protection & Public Figures Security',
    description: 'Executive security escort protocols, private aviation security, counter-surveillance, and secure residential protection.',
    sector_group: 'Secteur tertiaire',
    slug: 'vip-close-protection-security',
    tags: ['VIP Protection', 'Executive Security', 'Counter-Surveillance', 'Risk'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },

  // --- SECTEUR QUATERNAIRE (8) ---
  {
    id: 'sec_quat_ict',
    name: 'Information & Communication Technologies (ICT / SaaS / Cloud)',
    description: 'Distributed cloud hyperscalers, edge server virtualization, enterprise SaaS ecosystems, and subsea fiber optics.',
    sector_group: 'Secteur quaternaire',
    slug: 'ict-saas-cloud-computing',
    tags: ['Cloud', 'SaaS', 'ICT', 'Infrastructure', 'Networks'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_quat_ai',
    name: 'Artificial Intelligence, Data Science & Quantum Computing',
    description: 'Large language & reasoning models, quantum annealing algorithms, neural network synthesis, and predictive analytics.',
    sector_group: 'Secteur quaternaire',
    slug: 'artificial-intelligence-data-science-quantum',
    tags: ['AI', 'Quantum Computing', 'Data Science', 'Machine Learning', 'LLMs'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_quat_cyber',
    name: 'Cybersecurity & Digital Defense',
    description: 'Post-quantum cryptographic key distribution, zero-trust endpoint protection, SIEM telemetry, and red-team auditing.',
    sector_group: 'Secteur quaternaire',
    slug: 'cybersecurity-digital-defense',
    tags: ['Cybersecurity', 'Cryptography', 'Zero-Trust', 'Defense', 'InfoSec'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_quat_biotech',
    name: 'Biotechnology, Genomics & Bioengineering',
    description: 'CRISPR base-editing therapeutics, synthetic biology metabolic pathways, mRNA platforms, and longevity genomics.',
    sector_group: 'Secteur quaternaire',
    slug: 'biotechnology-genomics-bioengineering',
    tags: ['Biotech', 'Genomics', 'Synthetic Biology', 'CRISPR', 'mRNA'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_quat_photonics',
    name: 'Photonics, Precision Optics & Lasers',
    description: 'High-power industrial femtosecond lasers, LiDAR spatial sensors, silicon photonics transceivers, and optical computing.',
    sector_group: 'Secteur quaternaire',
    slug: 'photonics-precision-optics-lasers',
    tags: ['Photonics', 'Lasers', 'Optics', 'LiDAR', 'Quantum Optics'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_quat_rd',
    name: 'Scientific Research & Experimental Development (R&D)',
    description: 'Particle physics accelerators, fusion plasma containment, cryogenic laboratory instrumentation, and scientific discovery.',
    sector_group: 'Secteur quaternaire',
    slug: 'scientific-research-experimental-development',
    tags: ['R&D', 'Physics', 'DeepTech', 'Discovery', 'Laboratory'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_quat_consult',
    name: 'Strategic Consulting, Innovation & Knowledge Management',
    description: 'Global enterprise growth architecture, M&A due diligence, corporate innovation incubators, and sovereign economic planning.',
    sector_group: 'Secteur quaternaire',
    slug: 'strategic-consulting-innovation-knowledge',
    tags: ['Consulting', 'Strategy', 'Innovation', 'Knowledge', 'Advisory'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'sec_quat_creative',
    name: 'Cultural & Creative Industries & Interactive Media',
    description: 'Spatial computing visual production, world-building narrative engines, virtual production studios, and digital heritage.',
    sector_group: 'Secteur quaternaire',
    slug: 'cultural-creative-industries-interactive-media',
    tags: ['Creative Industries', 'Interactive Media', 'Culture', 'Transmedia', 'Entertainment'],
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z'
  }
];
