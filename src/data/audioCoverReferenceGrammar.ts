/**
 * Certified Audio Library - Cover Art Reference Style Grammar
 * 
 * Formalizes the visual reference style provided by the user based on 8 archival,
 * neo-brutalist, risograph-xerox and scientific specimen collage artworks.
 * 
 * Translates sonic identity into this exact visual aesthetic with genre-adapted
 * randomized subjects.
 */

export interface CoverReferenceArchetype {
  id: string;
  name: string;
  nameFr: string;
  description: string;
  keyVisualTokens: string[];
  spotColor: string;
  layoutPattern: string;
}

export const COVER_REFERENCE_ARCHETYPES: CoverReferenceArchetype[] = [
  {
    id: 'astronomical_specimen',
    name: 'Astronomical Specimen Plate',
    nameFr: 'Planche Spécimen Astronomique',
    description: 'Scientific plate engraving with multi-cell grid division, astronomical ink nebulas, stippled star clusters, specimen labels (Plate XXV, Fig. 1) on aged off-white archive paper.',
    keyVisualTokens: ['scientific grid frames', 'stippled ink wash nebulas', 'specimen catalog numbers', 'celestial coordinates', 'monochrome engraving grain'],
    spotColor: 'Carbon monochrome with faint sepia parchment tint',
    layoutPattern: 'Rigid multi-frame scientific plate with varying cell sizes and catalog indexing'
  },
  {
    id: 'neo_dada_streetwear',
    name: 'Cyber-Collage & Risograph Blue',
    nameFr: 'Cyber-Collage & Bleu Risographe',
    description: 'Brutalist street-culture zine collage with photocopier grain, central silhouette, electric cyan/blue risograph portrait cutout, wireframe globe icon and minimal red accent bars.',
    keyVisualTokens: ['photocopier xerox texture', 'cyan/cobalt riso ink portrait cutout', 'wireframe globe symbol', 'distressed tape lines', 'marker scribble notations'],
    spotColor: 'Electric Cyan (#0066FF / Risograph Blue) & Vermilion Red accents',
    layoutPattern: 'Asymmetrical mixed-media paste-up with overlaid cutouts and transparent tape'
  },
  {
    id: 'y2k_halftone_doodle',
    name: 'Post-Digital Streetwear & Doodle Aura',
    nameFr: 'Streetwear Post-Digital & Aura Gribouillis',
    description: 'High-key white paper canvas with dynamic central figure, hand-drawn wireframe doodle aura, halftone starbursts, red smiley icon with XX eyes, and wrinkled masking tape strip.',
    keyVisualTokens: ['dynamic full-body silhouette', 'marker doodle scribble aura', 'halftone dot pattern stars', 'red XX smiley icon', 'crinkled masking tape'],
    spotColor: 'Clean white ground with Signal Red (#E11D48) and Baby Blue halftone',
    layoutPattern: 'Floating central subject on vast clean negative space with surrounding graphic debris'
  },
  {
    id: 'brutalist_fallen_angel',
    name: 'Distressed Xerox & Schematic Callouts',
    nameFr: 'Xérox Distressed & Fléchage Schématique',
    description: 'Heavy photocopier noise, high-contrast stippled figure/wing, thin technical pointer lines labeling existential callouts (AGONY, FEAR, DEATH), bold lowercase grotesque headline, red square stamp.',
    keyVisualTokens: ['high-contrast stippled xerox', 'feathered charcoal wing', 'technical callout arrows', 'solid red square accent sticker', 'heavy photocopier toner dust'],
    spotColor: 'Deep charcoal black and cadmium red square stamp (#DC2626)',
    layoutPattern: 'Poster-style vertical tension with bold header, floating figure and micro-text footnotes'
  },
  {
    id: 'torn_paper_fisheye',
    name: 'Torn Paper & Cyanotype Architecture',
    nameFr: 'Papier Déchiré & Cyanotype Architectural',
    description: 'Torn paper diagonal edge separating clean white void from intense cobalt/blue cyanotype architectural background, distorted wide-angle perspective figures in baggy streetwear.',
    keyVisualTokens: ['raw torn paper deckle edge', 'cyanotype architectural blueprint wash', 'extreme wide-angle distorted perspective', 'xerox scan-line streaks', 'paper crease folds'],
    spotColor: 'Pure Ultramarine / Cyanotype Blue (#1D4ED8) against bright paper white',
    layoutPattern: 'Diagonal split composition with ripped paper boundary and inverted scale figures'
  },
  {
    id: 'tactical_grid_blueprint',
    name: 'Graph Paper & Tactical Exploded View',
    nameFr: 'Papier Millimétré & Vue Éclatée Tactique',
    description: 'Millimeter grid drafting sheet, deep blue ink cloud silhouette, exploded schematics of technical tactical gear with numbered red callouts, coordinate axes and numeric data strings.',
    keyVisualTokens: ['millimeter grid paper substrate', 'exploded tactical gear schematics', 'numeric serial string 3 4 2 7 5 6 0 9 1 5 2', 'coordinate graph curves', 'stencil crosshairs'],
    spotColor: 'Technical Graph Blue (#2563EB) and small red diagram callouts',
    layoutPattern: 'Technical patent drafting sheet with coordinate axes and aligned component insets'
  },
  {
    id: 'expressionist_contact_sheet',
    name: 'Contact Sheet & Oil Pastel Framing',
    nameFr: 'Planche Contact & Cadres Pastel Gras',
    description: 'Thick hand-drawn charcoal/oil pastel border frames, cyanotype photographic portrait with vertical scan lines, smeared black oil block, handwritten notes, starbursts and red tape tab.',
    keyVisualTokens: ['thick black oil-pastel box frames', 'cyan photographic portrait with CRT scanlines', 'handwritten cursive notes', 'solid black smudged block', 'crimson tape tab'],
    spotColor: 'Deep carbon black, Prussian blue portrait, crimson tape accent',
    layoutPattern: 'Contact-sheet grid with irregular hand-drawn borders and varied portrait crops'
  },
  {
    id: 'monochrome_os_window',
    name: 'Minimalist OS GUI & Cast Shadow',
    nameFr: 'Interface OS Rétro & Ombre Portée',
    description: 'Sterile off-white paper canvas, high-contrast black figure casting deep elongated shadow, retro computer OS window displaying ceramic mannequin busts, floating data spreadsheet table, outline tribal typography.',
    keyVisualTokens: ['floating retro desktop GUI window', 'monochrome mannequin bust lineup', 'data spreadsheet table window', 'elongated dark cast shadow', 'tribal outline typography'],
    spotColor: 'Stark monochrome black & white with subtle red OS window close button',
    layoutPattern: 'Constructivist digital-analogue collage with strict orthogonal window alignments'
  }
];

// Curated randomized subjects adapted to musical style
const GENRE_SUBJECT_POOLS: Record<string, string[]> = {
  trap: [
    'a dynamic silhouette in oversized tactical streetwear with an exploded schematic of an aerodynamic chest rig, technical pointer callouts and a floating cyan risograph portrait inset',
    'a high-contrast stippled fallen figure with massive feathered wings labeled with schematic coordinates, hovering against a distressed paper background with a solitary red square stamp',
    'a low-angle distorted figure casting an elongated shadow across millimeter drafting paper, flanked by retro GUI data windows and floating outline vector stars',
    'a street-culture figure with scribbled wireframe aura and red XX smiley stamp, surrounded by halftone starbursts and crinkled masking tape strips'
  ],
  drill: [
    'a deep-shadowed hooded silhouette with wide-angle perspective boots, overlaid with technical exploded tactical vest diagrams, coordinate axes and monospaced serial numbers',
    'a high-contrast xerox figure with scribbled facial aura, set against millimeter grid paper with stencil crosshairs and numbered red pointer arrows',
    'a brutalist multi-frame contact sheet with hand-drawn oil pastel borders, featuring high-contrast masked faces in prussian blue with CRT scan lines',
    'an imposing black silhouette casting an intense shadow over architectural drafting lines, with floating retro OS windows displaying ceramic mannequin busts'
  ],
  ambient: [
    'an archival astronomical plate engraving (Plate XXV) with multi-frame grid cells containing ink-wash nebulas, stippled stellar dust clusters and specimen catalog numbers',
    'a serene minimalist cyanotype blueprint of celestial planetary rings and orbital trajectory curves, set on aged off-white archive paper with delicate coordinate markings',
    'a torn-paper composition revealing a deep ultramarine atmospheric horizon behind a solitary floating figure, with faint scan-line streaks and scientific annotations',
    'a multi-cell specimen chart with microscopic acoustic wave patterns in carbon ink wash, surrounded by millimeter grid ticks and Greek catalog designations'
  ],
  techno: [
    'a high-contrast black figure in mid-stride casting a sharp geometric shadow, flanked by retro desktop GUI windows containing mannequin busts and floating coordinate data tables',
    'an exploded cybernetic mechanism diagram on millimeter graph paper with numbered red callouts, stencil crosshairs, and a deep blue ink cloud silhouette',
    'a brutalist constructivist zine page with bold lowercase grotesque lettering, high-contrast xerox textures, barbed-wire tribal flourishes, and CRT scan lines',
    'a contact-sheet grid of thick hand-drawn oil pastel frames containing strobe-lit architectural details in electric cyan and deep black ink blocks'
  ],
  electronic: [
    'a retro-digital collage featuring a wireframe globe symbol, a cyan risograph portrait cutout, technical coordinate ticks and red accent bars on textured archival paper',
    'an analog oscilloscope waveform curve intersecting a high-contrast figure with scribbled wireframe aura and halftone starbursts',
    'a floating retro OS window displaying ceramic mannequin heads aligned over a technical graph with mathematical curves and coordinate axes',
    'a multi-frame scientific plate with sound-wave vibration spectrograms rendered in stippled ink wash and cataloged with astronomical plate notations'
  ],
  jazz: [
    'a contact-sheet collage with hand-drawn oil-pastel frames showcasing cyanotype close-ups of hands on instrument keys, handwritten cursive notes and a crimson tape tab',
    'an archival scientific plate with acoustic resonance nodal diagrams, vintage catalog typography and subtle sepia-tinted paper grain',
    'a torn-paper split revealing a deep blue cyanotype silhouette against off-white deckle-edge paper with subtle xerox photocopy dust and tape folds',
    'a minimalist silhouette surrounded by delicate musical frequency curves on millimeter grid paper with understated red numerical stamps'
  ],
  hiphop: [
    'a classic street-culture zine paste-up with a central baggy-silhouette figure, blue riso photo inset, wireframe globe icon, marker doodles and tape folds',
    'a dynamic figure with scribbled wireframe aura and red smiley face icon with XX eyes, floating on clean white textured paper with halftone starbursts',
    'a high-contrast xerox fallen angel figure with textured wings and technical schematic callout lines labeling emotional vectors',
    'an exploded view of analog sampling gear and tactical streetwear on millimeter graph paper with coordinate serial numbers'
  ],
  rock: [
    'a torn-paper diagonal split with raw deckle edge separating pure white space from deep cobalt distressed architectural print, with a distorted wide-angle perspective skater figure',
    'a heavy xerox photocopier collage with smeared black oil pastel blocks, bold distressed typography, handwritten scribbles and red masking tape accents',
    'a contact sheet of distorted performance portraits with vertical CRT scanlines, framed in thick charcoal borders with starburst scribbles',
    'a fallen silhouette with charcoal feathered wings, heavy toner dust, existential pointer labels and an off-center red square sticker'
  ],
  default: [
    'a central figure with dynamic pose integrated into a neo-brutalist archival collage on textured off-white paper, featuring cyan risograph photo insets, millimeter graph lines and red stamp accents',
    'a scientific specimen plate with multi-cell grid divisions containing ink-stippled abstract forms, technical patent diagrams, and coordinate callouts',
    'a high-contrast xerox silhouette casting an elongated shadow across clean drafting paper, with floating retro GUI windows, outline vector stars and masking tape textures',
    'a torn-paper composition with raw deckle edges, combining deep blue cyanotype architectural elements, marker doodle auras, and bold grotesque micro-typography'
  ]
};

// Generates a randomized genre-adapted subject
export const getGenreAdaptedSubject = (genre: string, subgenre: string, element: string, seed?: number): { subject: string; archetype: CoverReferenceArchetype } => {
  const g = genre.toLowerCase();
  const s = subgenre.toLowerCase();

  let pool = GENRE_SUBJECT_POOLS.default;
  if (g.includes('trap')) pool = GENRE_SUBJECT_POOLS.trap;
  else if (g.includes('drill')) pool = GENRE_SUBJECT_POOLS.drill;
  else if (g.includes('ambient') || g.includes('drone') || g.includes('cinematic')) pool = GENRE_SUBJECT_POOLS.ambient;
  else if (g.includes('techno') || g.includes('industrial') || g.includes('electro')) pool = GENRE_SUBJECT_POOLS.techno;
  else if (g.includes('electronic') || g.includes('house') || g.includes('synth')) pool = GENRE_SUBJECT_POOLS.electronic;
  else if (g.includes('jazz') || g.includes('soul') || g.includes('funk')) pool = GENRE_SUBJECT_POOLS.jazz;
  else if (g.includes('hip') || g.includes('hop') || g.includes('boom')) pool = GENRE_SUBJECT_POOLS.hiphop;
  else if (g.includes('rock') || g.includes('punk') || g.includes('metal')) pool = GENRE_SUBJECT_POOLS.rock;

  // Use pseudo-random or seed
  const numericSeed = seed !== undefined ? Math.abs(seed) : Math.floor(Math.random() * 1000);
  const subjectIndex = numericSeed % pool.length;
  const archetypeIndex = (numericSeed + 3) % COVER_REFERENCE_ARCHETYPES.length;

  return {
    subject: pool[subjectIndex],
    archetype: COVER_REFERENCE_ARCHETYPES[archetypeIndex]
  };
};

/**
 * Builds the Master Cover Prompt strictly incorporating the 8 reference images'
 * artistic DNA, adapted to the musical genre with a randomized subject.
 */
export const buildReferenceMasterCoverPrompt = (
  root: string,
  genre: string,
  subgenre: string,
  element: string,
  audioMasterPrompt: string,
  options?: {
    forcedArchetypeId?: string;
    seed?: number;
  }
): { prompt: string; subject: string; archetype: CoverReferenceArchetype } => {
  const { subject, archetype: defaultArchetype } = getGenreAdaptedSubject(genre, subgenre, element, options?.seed);
  const archetype = options?.forcedArchetypeId
    ? (COVER_REFERENCE_ARCHETYPES.find(a => a.id === options.forcedArchetypeId) || defaultArchetype)
    : defaultArchetype;

  const promptText = 
`CERTIFIED VISUAL MASTER PROMPT — SINGLE / ALBUM COVER
AESTHETIC REFERENCE: ARCHIVAL POST-DIGITAL NEO-BRUTALIST COLLAGE & RISOGRAPH

Create an ORIGINAL, finished square 1:1 single/album cover artwork strictly following the aesthetic grammar of the Certified Reference Collection (archival zine paste-up, xerox photocopier grain, astronomical/patent diagram plates, risograph spot colors, and graphic schematic framing).

SOURCE MUSICAL CLASSIFICATION
Drum Root: ${root}
Melodic Genre: ${genre}
Subgenre: ${subgenre}
Concrete Musical Element: ${element}

GENRE-ADAPTED RANDOM SUBJECT
Subject Matter: ${subject}
Musical Translation: Translate the rhythmic tempo and weight of ${root} and the harmonic vibe of ${genre} (${subgenre}) into the tension, posture, and spatial density of this subject.

REFERENCE AESTHETIC GRAMMAR & VISUAL DNA (MANDATORY)
1. SUBSTRATE & TEXTURE:
   - Off-white archival cotton rag paper, fine newsprint, or millimeter graph/grid drafting paper background.
   - High-contrast monochrome xerox toner grain, authentic photocopier dust, subtle paper fold creases, transparent masking tape strips with wrinkles, and halftone dot stippling.
   - No clean CGI gradients, no 3D digital gloss, no plastic sheen. Tactile printmaking texture only.

2. COMPOSITION & GRAPHIC FRAMING:
   - Layout Archetype: ${archetype.name} — ${archetype.layoutPattern}.
   - Multi-panel divisions: scientific specimen grid frames, contact-sheet film cells, or retro floating OS GUI windows.
   - High dynamic contrast: juxtapose dense technical diagram clusters (schematics, curves, coordinate lines) against stark, clean negative space.

3. COLOR PALETTE & SPOT INK LOGIC:
   - Foundation: Stark monochromatic ink (deep carbon/charcoal black, bone/off-white paper canvas).
   - Spot Color Accents: ${archetype.spotColor}.
   - Strategic highlights: Electric Cyan / Risograph Cobalt (#0066FF) photo or wash insets, paired with precision Vermilion / Signal Red (#DC2626) accents (coordinate stamps, XX eyes, callout arrows, or red square stickers).

4. SCHEMATIC & TYPOGRAPHIC ELEMENTS:
   - Archival scientific notations (e.g. "Plate XXV", "Fig. 1", coordinate serial numbers like "3 4 2 7 5 6 0 9 1 5 2").
   - Technical schematic callouts with razor-thin pointer arrows labeling physical or emotional components.
   - Graphic micro-motifs: hand-drawn marker doodle aura, distressed starbursts, tribal/barbed-wire vector flourishes, crosshair alignment ticks (+).
   - Bold lowercase grotesque headline placement (e.g. brutalist title zone), leaving clean intentional space for release typography.

5. ORIGINALITY & FINISH:
   - High-fashion editorial and avant-garde music packaging finish.
   - Do not copy specific trademarked artist likenesses or copyrighted logos.
   - Produce a cohesive, museum-grade release cover that looks like an authentic physical art print from the Certified Reference Collection.

AUDIO MASTER PROMPT CONTEXT
${audioMasterPrompt}

FINAL CONSTRAINT
The final cover artwork must look like it belongs to the exact same visual universe as the 8 Certified reference artworks: textured archival paper, high-contrast xerox and risograph spot inks, technical/celestial schematics, and an avant-garde editorial collage centered around: ${subject}.`;

  return {
    prompt: promptText,
    subject,
    archetype
  };
};
