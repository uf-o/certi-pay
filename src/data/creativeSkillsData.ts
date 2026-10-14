import { CreativeSkillCategory, CreativeSkill } from '../types.js';

// Restored from the original CERTIFIED-Ply catalog: 91 Creative Crafts in 12 categories.
export const SKILL_CATEGORIES_DATA: CreativeSkillCategory[] = [
  {
    "id": "cat_creative_01",
    "name": "🎨 Visual Arts, Fine Arts & Fine Crafts",
    "description": "Creative craft category: Visual Arts, Fine Arts & Fine Crafts.",
    "display_order": 1,
    "icon_name": "Palette"
  },
  {
    "id": "cat_creative_02",
    "name": "🎬 Audiovisual, Cinema & Video",
    "description": "Creative craft category: Audiovisual, Cinema & Video.",
    "display_order": 2,
    "icon_name": "Clapperboard"
  },
  {
    "id": "cat_creative_03",
    "name": "🎵 Music & Audio Industry",
    "description": "Creative craft category: Music & Audio Industry.",
    "display_order": 3,
    "icon_name": "Music"
  },
  {
    "id": "cat_creative_04",
    "name": "🎭 Performing Arts (Theater, Dance, Circus, Opera)",
    "description": "Creative craft category: Performing Arts (Theater, Dance, Circus, Opera).",
    "display_order": 4,
    "icon_name": "PenTool"
  },
  {
    "id": "cat_creative_05",
    "name": "📚 Publishing, Books & Literature",
    "description": "Creative craft category: Publishing, Books & Literature.",
    "display_order": 5,
    "icon_name": "Shirt"
  },
  {
    "id": "cat_creative_06",
    "name": "✒️ Graphic Arts, Illustration & Comics",
    "description": "Creative craft category: Graphic Arts, Illustration & Comics.",
    "display_order": 6,
    "icon_name": "Hammer"
  },
  {
    "id": "cat_creative_07",
    "name": "👠 Fashion, Textile & Wearable Design",
    "description": "Creative craft category: Fashion, Textile & Wearable Design.",
    "display_order": 7,
    "icon_name": "BookOpen"
  },
  {
    "id": "cat_creative_08",
    "name": "🎮 Video Games & Interactive Digital Creation",
    "description": "Creative craft category: Video Games & Interactive Digital Creation.",
    "display_order": 8,
    "icon_name": "Camera"
  },
  {
    "id": "cat_creative_09",
    "name": "📐 Global, Product & Spatial Design",
    "description": "Creative craft category: Global, Product & Spatial Design.",
    "display_order": 9,
    "icon_name": "Drama"
  },
  {
    "id": "cat_creative_10",
    "name": "📢 Advertising, Brand & Visual Strategy",
    "description": "Creative craft category: Advertising, Brand & Visual Strategy.",
    "display_order": 10,
    "icon_name": "Flower2"
  },
  {
    "id": "cat_creative_11",
    "name": "🏛️ Architecture, Heritage & Scenography",
    "description": "Creative craft category: Architecture, Heritage & Scenography.",
    "display_order": 11,
    "icon_name": "Mic"
  },
  {
    "id": "cat_creative_12",
    "name": "📻 Media, Journalism & Content Creation",
    "description": "Creative craft category: Media, Journalism & Content Creation.",
    "display_order": 12,
    "icon_name": "Sparkles"
  }
];

export const CREATIVE_SKILLS_DATA: CreativeSkill[] = [
  {
    "id": "fine_artist",
    "category_id": "cat_creative_01",
    "name": "Visual / Fine Artist",
    "slug": "fine-artist",
    "description": "Creates contemporary multi-medium artworks and installations.",
    "capabilities": [
      "Creates contemporary multi-medium artworks and installations."
    ],
    "typical_deliverables": [
      "Visual / Fine Artist deliverable"
    ],
    "typical_services": [
      "Visual / Fine Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving visual / fine artist."
    ],
    "creative_methods": [
      "Creates contemporary multi-medium artworks and installations."
    ],
    "output_types": [
      "Visual / Fine Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "painter",
    "category_id": "cat_creative_01",
    "name": "Painter / Muralist",
    "slug": "painter",
    "description": "Produces pictorial works on canvas, structures, or architectural walls.",
    "capabilities": [
      "Produces pictorial works on canvas, structures, or architectural walls."
    ],
    "typical_deliverables": [
      "Painter / Muralist deliverable"
    ],
    "typical_services": [
      "Painter / Muralist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving painter / muralist."
    ],
    "creative_methods": [
      "Produces pictorial works on canvas, structures, or architectural walls."
    ],
    "output_types": [
      "Painter / Muralist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "sculptor",
    "category_id": "cat_creative_01",
    "name": "Sculptor",
    "slug": "sculptor",
    "description": "Shapes 3D volumes in stone, wood, metal, composite or clay.",
    "capabilities": [
      "Shapes 3D volumes in stone, wood, metal, composite or clay."
    ],
    "typical_deliverables": [
      "Sculptor deliverable"
    ],
    "typical_services": [
      "Sculptor"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving sculptor."
    ],
    "creative_methods": [
      "Shapes 3D volumes in stone, wood, metal, composite or clay."
    ],
    "output_types": [
      "Sculptor"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "ceramicist",
    "category_id": "cat_creative_01",
    "name": "Ceramicist / Potter",
    "slug": "ceramicist",
    "description": "Shapes and fires high-temperature earthen and ceramic objects.",
    "capabilities": [
      "Shapes and fires high-temperature earthen and ceramic objects."
    ],
    "typical_deliverables": [
      "Ceramicist / Potter deliverable"
    ],
    "typical_services": [
      "Ceramicist / Potter"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving ceramicist / potter."
    ],
    "creative_methods": [
      "Shapes and fires high-temperature earthen and ceramic objects."
    ],
    "output_types": [
      "Ceramicist / Potter"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "stained_glass_mosaic",
    "category_id": "cat_creative_01",
    "name": "Stained Glass / Mosaic Artist",
    "slug": "stained-glass-mosaic",
    "description": "Assembles glass or tesserae to construct luminous decorative works.",
    "capabilities": [
      "Assembles glass or tesserae to construct luminous decorative works."
    ],
    "typical_deliverables": [
      "Stained Glass / Mosaic Artist deliverable"
    ],
    "typical_services": [
      "Stained Glass / Mosaic Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving stained glass / mosaic artist."
    ],
    "creative_methods": [
      "Assembles glass or tesserae to construct luminous decorative works."
    ],
    "output_types": [
      "Stained Glass / Mosaic Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "printmaker_engraver",
    "category_id": "cat_creative_01",
    "name": "Printmaker / Engraver / Lithographer",
    "slug": "printmaker-engraver",
    "description": "Etches or engraves matrices for high-precision fine art printing.",
    "capabilities": [
      "Etches or engraves matrices for high-precision fine art printing."
    ],
    "typical_deliverables": [
      "Printmaker / Engraver / Lithographer deliverable"
    ],
    "typical_services": [
      "Printmaker / Engraver / Lithographer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving printmaker / engraver / lithographer."
    ],
    "creative_methods": [
      "Etches or engraves matrices for high-precision fine art printing."
    ],
    "output_types": [
      "Printmaker / Engraver / Lithographer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "jeweler_metalsmith",
    "category_id": "cat_creative_01",
    "name": "Jeweler / Goldsmith / Metalsmith",
    "slug": "jeweler-metalsmith",
    "description": "Crafts precious metals, gems, and ornamental body adornments.",
    "capabilities": [
      "Crafts precious metals, gems, and ornamental body adornments."
    ],
    "typical_deliverables": [
      "Jeweler / Goldsmith / Metalsmith deliverable"
    ],
    "typical_services": [
      "Jeweler / Goldsmith / Metalsmith"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving jeweler / goldsmith / metalsmith."
    ],
    "creative_methods": [
      "Crafts precious metals, gems, and ornamental body adornments."
    ],
    "output_types": [
      "Jeweler / Goldsmith / Metalsmith"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "art_blacksmith",
    "category_id": "cat_creative_01",
    "name": "Artistic Blacksmith / Ironworker",
    "slug": "art-blacksmith",
    "description": "Shapes wrought iron for structural, aesthetic, and decorative purposes.",
    "capabilities": [
      "Shapes wrought iron for structural, aesthetic, and decorative purposes."
    ],
    "typical_deliverables": [
      "Artistic Blacksmith / Ironworker deliverable"
    ],
    "typical_services": [
      "Artistic Blacksmith / Ironworker"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving artistic blacksmith / ironworker."
    ],
    "creative_methods": [
      "Shapes wrought iron for structural, aesthetic, and decorative purposes."
    ],
    "output_types": [
      "Artistic Blacksmith / Ironworker"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fine_woodworker",
    "category_id": "cat_creative_01",
    "name": "Fine Cabinetmaker / Wood Artist",
    "slug": "fine-woodworker",
    "description": "Designs and builds bespoke high-end furniture and wooden masterpieces.",
    "capabilities": [
      "Designs and builds bespoke high-end furniture and wooden masterpieces."
    ],
    "typical_deliverables": [
      "Fine Cabinetmaker / Wood Artist deliverable"
    ],
    "typical_services": [
      "Fine Cabinetmaker / Wood Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving fine cabinetmaker / wood artist."
    ],
    "creative_methods": [
      "Designs and builds bespoke high-end furniture and wooden masterpieces."
    ],
    "output_types": [
      "Fine Cabinetmaker / Wood Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "glassblower",
    "category_id": "cat_creative_01",
    "name": "Glassblower",
    "slug": "glassblower",
    "description": "Manipulates molten glass to craft functional and sculptural forms.",
    "capabilities": [
      "Manipulates molten glass to craft functional and sculptural forms."
    ],
    "typical_deliverables": [
      "Glassblower deliverable"
    ],
    "typical_services": [
      "Glassblower"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving glassblower."
    ],
    "creative_methods": [
      "Manipulates molten glass to craft functional and sculptural forms."
    ],
    "output_types": [
      "Glassblower"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "calligrapher",
    "category_id": "cat_creative_01",
    "name": "Calligrapher / Lettering Artist",
    "slug": "calligrapher",
    "description": "Practices ornate manuscript lettering and expressive typography.",
    "capabilities": [
      "Practices ornate manuscript lettering and expressive typography."
    ],
    "typical_deliverables": [
      "Calligrapher / Lettering Artist deliverable"
    ],
    "typical_services": [
      "Calligrapher / Lettering Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving calligrapher / lettering artist."
    ],
    "creative_methods": [
      "Practices ornate manuscript lettering and expressive typography."
    ],
    "output_types": [
      "Calligrapher / Lettering Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "art_conservator",
    "category_id": "cat_creative_01",
    "name": "Art Conservator / Restorer",
    "slug": "art-conservator",
    "description": "Preserves and rehabilitates historical paintings, sculptures, and textiles.",
    "capabilities": [
      "Preserves and rehabilitates historical paintings, sculptures, and textiles."
    ],
    "typical_deliverables": [
      "Art Conservator / Restorer deliverable"
    ],
    "typical_services": [
      "Art Conservator / Restorer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving art conservator / restorer."
    ],
    "creative_methods": [
      "Preserves and rehabilitates historical paintings, sculptures, and textiles."
    ],
    "output_types": [
      "Art Conservator / Restorer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "film_director",
    "category_id": "cat_creative_02",
    "name": "Film / Creative Director",
    "slug": "film-director",
    "description": "Steers the artistic and technical direction of film and media.",
    "capabilities": [
      "Steers the artistic and technical direction of film and media."
    ],
    "typical_deliverables": [
      "Film / Creative Director deliverable"
    ],
    "typical_services": [
      "Film / Creative Director"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving film / creative director."
    ],
    "creative_methods": [
      "Steers the artistic and technical direction of film and media."
    ],
    "output_types": [
      "Film / Creative Director"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "screenwriter",
    "category_id": "cat_creative_02",
    "name": "Screenwriter / Dialogue Writer",
    "slug": "screenwriter",
    "description": "Crafts narrative arcs, dramatic structures, scripts, and dialogues.",
    "capabilities": [
      "Crafts narrative arcs, dramatic structures, scripts, and dialogues."
    ],
    "typical_deliverables": [
      "Screenwriter / Dialogue Writer deliverable"
    ],
    "typical_services": [
      "Screenwriter / Dialogue Writer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving screenwriter / dialogue writer."
    ],
    "creative_methods": [
      "Crafts narrative arcs, dramatic structures, scripts, and dialogues."
    ],
    "output_types": [
      "Screenwriter / Dialogue Writer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "cinematographer",
    "category_id": "cat_creative_02",
    "name": "Cinematographer / Director of Photography",
    "slug": "cinematographer",
    "description": "Shapes the visual identity through lighting, cameras, and optics.",
    "capabilities": [
      "Shapes the visual identity through lighting, cameras, and optics."
    ],
    "typical_deliverables": [
      "Cinematographer / Director of Photography deliverable"
    ],
    "typical_services": [
      "Cinematographer / Director of Photography"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving cinematographer / director of photography."
    ],
    "creative_methods": [
      "Shapes the visual identity through lighting, cameras, and optics."
    ],
    "output_types": [
      "Cinematographer / Director of Photography"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "camera_operator",
    "category_id": "cat_creative_02",
    "name": "Camera Operator / Videographer",
    "slug": "camera-operator",
    "description": "Controls framing, lens dynamics, and camera motion on set.",
    "capabilities": [
      "Controls framing, lens dynamics, and camera motion on set."
    ],
    "typical_deliverables": [
      "Camera Operator / Videographer deliverable"
    ],
    "typical_services": [
      "Camera Operator / Videographer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving camera operator / videographer."
    ],
    "creative_methods": [
      "Controls framing, lens dynamics, and camera motion on set."
    ],
    "output_types": [
      "Camera Operator / Videographer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "video_editor",
    "category_id": "cat_creative_02",
    "name": "Film & Video Editor",
    "slug": "video-editor",
    "description": "Assembles footage, pacing, and narrative flow in post-production.",
    "capabilities": [
      "Assembles footage, pacing, and narrative flow in post-production."
    ],
    "typical_deliverables": [
      "Film & Video Editor deliverable"
    ],
    "typical_services": [
      "Film & Video Editor"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving film & video editor."
    ],
    "creative_methods": [
      "Assembles footage, pacing, and narrative flow in post-production."
    ],
    "output_types": [
      "Film & Video Editor"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "foley_artist",
    "category_id": "cat_creative_02",
    "name": "Foley Artist / Sound Editor",
    "slug": "foley-artist",
    "description": "Designs, captures, and synchronizes real-world action sound effects.",
    "capabilities": [
      "Designs, captures, and synchronizes real-world action sound effects."
    ],
    "typical_deliverables": [
      "Foley Artist / Sound Editor deliverable"
    ],
    "typical_services": [
      "Foley Artist / Sound Editor"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving foley artist / sound editor."
    ],
    "creative_methods": [
      "Designs, captures, and synchronizes real-world action sound effects."
    ],
    "output_types": [
      "Foley Artist / Sound Editor"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "sound_re_recording_mixer",
    "category_id": "cat_creative_02",
    "name": "Sound Mixer & Audio Post Engineer",
    "slug": "sound-re-recording-mixer",
    "description": "Balances dialogues, music, and ambient soundscapes.",
    "capabilities": [
      "Balances dialogues, music, and ambient soundscapes."
    ],
    "typical_deliverables": [
      "Sound Mixer & Audio Post Engineer deliverable"
    ],
    "typical_services": [
      "Sound Mixer & Audio Post Engineer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving sound mixer & audio post engineer."
    ],
    "creative_methods": [
      "Balances dialogues, music, and ambient soundscapes."
    ],
    "output_types": [
      "Sound Mixer & Audio Post Engineer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "production_designer",
    "category_id": "cat_creative_02",
    "name": "Production Designer / Prop Master",
    "slug": "production-designer",
    "description": "Conceives and builds physical set environments and key props.",
    "capabilities": [
      "Conceives and builds physical set environments and key props."
    ],
    "typical_deliverables": [
      "Production Designer / Prop Master deliverable"
    ],
    "typical_services": [
      "Production Designer / Prop Master"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving production designer / prop master."
    ],
    "creative_methods": [
      "Conceives and builds physical set environments and key props."
    ],
    "output_types": [
      "Production Designer / Prop Master"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "costume_sfx_makeup",
    "category_id": "cat_creative_02",
    "name": "Costume Designer / SFX Makeup Artist",
    "slug": "costume-sfx-makeup",
    "description": "Designs character wardrobes, prosthetic FX, and creature looks.",
    "capabilities": [
      "Designs character wardrobes, prosthetic FX, and creature looks."
    ],
    "typical_deliverables": [
      "Costume Designer / SFX Makeup Artist deliverable"
    ],
    "typical_services": [
      "Costume Designer / SFX Makeup Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving costume designer / sfx makeup artist."
    ],
    "creative_methods": [
      "Designs character wardrobes, prosthetic FX, and creature looks."
    ],
    "output_types": [
      "Costume Designer / SFX Makeup Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "storyboard_artist",
    "category_id": "cat_creative_02",
    "name": "Storyboard Artist",
    "slug": "storyboard-artist",
    "description": "Translates scripts into frame-by-frame visual shot sequences.",
    "capabilities": [
      "Translates scripts into frame-by-frame visual shot sequences."
    ],
    "typical_deliverables": [
      "Storyboard Artist deliverable"
    ],
    "typical_services": [
      "Storyboard Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving storyboard artist."
    ],
    "creative_methods": [
      "Translates scripts into frame-by-frame visual shot sequences."
    ],
    "output_types": [
      "Storyboard Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "colorist",
    "category_id": "cat_creative_02",
    "name": "Film Colorist / Color Grader",
    "slug": "colorist",
    "description": "Harmonizes and grades color palettes across footage.",
    "capabilities": [
      "Harmonizes and grades color palettes across footage."
    ],
    "typical_deliverables": [
      "Film Colorist / Color Grader deliverable"
    ],
    "typical_services": [
      "Film Colorist / Color Grader"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving film colorist / color grader."
    ],
    "creative_methods": [
      "Harmonizes and grades color palettes across footage."
    ],
    "output_types": [
      "Film Colorist / Color Grader"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "vfx_supervisor",
    "category_id": "cat_creative_02",
    "name": "VFX Supervisor / 3D Compositor",
    "slug": "vfx-supervisor",
    "description": "Imagines, simulates, and integrates photoreal digital visual effects.",
    "capabilities": [
      "Imagines, simulates, and integrates photoreal digital visual effects."
    ],
    "typical_deliverables": [
      "VFX Supervisor / 3D Compositor deliverable"
    ],
    "typical_services": [
      "VFX Supervisor / 3D Compositor"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving vfx supervisor / 3d compositor."
    ],
    "creative_methods": [
      "Imagines, simulates, and integrates photoreal digital visual effects."
    ],
    "output_types": [
      "VFX Supervisor / 3D Compositor"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "showrunner",
    "category_id": "cat_creative_02",
    "name": "Showrunner / Series Creator",
    "slug": "showrunner",
    "description": "Leads overall narrative direction and executive production.",
    "capabilities": [
      "Leads overall narrative direction and executive production."
    ],
    "typical_deliverables": [
      "Showrunner / Series Creator deliverable"
    ],
    "typical_services": [
      "Showrunner / Series Creator"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving showrunner / series creator."
    ],
    "creative_methods": [
      "Leads overall narrative direction and executive production."
    ],
    "output_types": [
      "Showrunner / Series Creator"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "music_composer",
    "category_id": "cat_creative_03",
    "name": "Music Composer / Orchestrator",
    "slug": "music-composer",
    "description": "Writes original melodies, harmonies, and thematic orchestral scores.",
    "capabilities": [
      "Writes original melodies, harmonies, and thematic orchestral scores."
    ],
    "typical_deliverables": [
      "Music Composer / Orchestrator deliverable"
    ],
    "typical_services": [
      "Music Composer / Orchestrator"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving music composer / orchestrator."
    ],
    "creative_methods": [
      "Writes original melodies, harmonies, and thematic orchestral scores."
    ],
    "output_types": [
      "Music Composer / Orchestrator"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "singer_songwriter",
    "category_id": "cat_creative_03",
    "name": "Singer-Songwriter / Lyricist",
    "slug": "singer-songwriter",
    "description": "Composes lyrics, melodies, and vocal performances.",
    "capabilities": [
      "Composes lyrics, melodies, and vocal performances."
    ],
    "typical_deliverables": [
      "Singer-Songwriter / Lyricist deliverable"
    ],
    "typical_services": [
      "Singer-Songwriter / Lyricist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving singer-songwriter / lyricist."
    ],
    "creative_methods": [
      "Composes lyrics, melodies, and vocal performances."
    ],
    "output_types": [
      "Singer-Songwriter / Lyricist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "music_arranger",
    "category_id": "cat_creative_03",
    "name": "Music Arranger / Producer",
    "slug": "music-arranger",
    "description": "Adapts and arranges compositions across diverse instrumentations.",
    "capabilities": [
      "Adapts and arranges compositions across diverse instrumentations."
    ],
    "typical_deliverables": [
      "Music Arranger / Producer deliverable"
    ],
    "typical_services": [
      "Music Arranger / Producer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving music arranger / producer."
    ],
    "creative_methods": [
      "Adapts and arranges compositions across diverse instrumentations."
    ],
    "output_types": [
      "Music Arranger / Producer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "beatmaker",
    "category_id": "cat_creative_03",
    "name": "Beatmaker / Music Producer",
    "slug": "beatmaker",
    "description": "Engineers rhythmic foundations and contemporary production tracks.",
    "capabilities": [
      "Engineers rhythmic foundations and contemporary production tracks."
    ],
    "typical_deliverables": [
      "Beatmaker / Music Producer deliverable"
    ],
    "typical_services": [
      "Beatmaker / Music Producer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving beatmaker / music producer."
    ],
    "creative_methods": [
      "Engineers rhythmic foundations and contemporary production tracks."
    ],
    "output_types": [
      "Beatmaker / Music Producer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "sound_designer",
    "category_id": "cat_creative_03",
    "name": "Sound Designer / Acoustic Architect",
    "slug": "sound-designer",
    "description": "Creates acoustic brand identities, UI auditory cues, and sonic landscapes.",
    "capabilities": [
      "Creates acoustic brand identities, UI auditory cues, and sonic landscapes."
    ],
    "typical_deliverables": [
      "Sound Designer / Acoustic Architect deliverable"
    ],
    "typical_services": [
      "Sound Designer / Acoustic Architect"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving sound designer / acoustic architect."
    ],
    "creative_methods": [
      "Creates acoustic brand identities, UI auditory cues, and sonic landscapes."
    ],
    "output_types": [
      "Sound Designer / Acoustic Architect"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "music_artistic_director",
    "category_id": "cat_creative_03",
    "name": "Musical Artistic Director / A&R",
    "slug": "music-artistic-director",
    "description": "Guides aesthetic vision, talent curation, and sonic brand identities.",
    "capabilities": [
      "Guides aesthetic vision, talent curation, and sonic brand identities."
    ],
    "typical_deliverables": [
      "Musical Artistic Director / A&R deliverable"
    ],
    "typical_services": [
      "Musical Artistic Director / A&R"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving musical artistic director / a&r."
    ],
    "creative_methods": [
      "Guides aesthetic vision, talent curation, and sonic brand identities."
    ],
    "output_types": [
      "Musical Artistic Director / A&R"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "dj_electronic_artist",
    "category_id": "cat_creative_03",
    "name": "Electronic Producer / DJ",
    "slug": "dj-electronic-artist",
    "description": "Creates and remixes electronic music for stage and digital release.",
    "capabilities": [
      "Creates and remixes electronic music for stage and digital release."
    ],
    "typical_deliverables": [
      "Electronic Producer / DJ deliverable"
    ],
    "typical_services": [
      "Electronic Producer / DJ"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving electronic producer / dj."
    ],
    "creative_methods": [
      "Creates and remixes electronic music for stage and digital release."
    ],
    "output_types": [
      "Electronic Producer / DJ"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "luthier",
    "category_id": "cat_creative_03",
    "name": "Luthier / Instrument Maker",
    "slug": "luthier",
    "description": "Designs, crafts, and restores precision acoustic and string instruments.",
    "capabilities": [
      "Designs, crafts, and restores precision acoustic and string instruments."
    ],
    "typical_deliverables": [
      "Luthier / Instrument Maker deliverable"
    ],
    "typical_services": [
      "Luthier / Instrument Maker"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving luthier / instrument maker."
    ],
    "creative_methods": [
      "Designs, crafts, and restores precision acoustic and string instruments."
    ],
    "output_types": [
      "Luthier / Instrument Maker"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "music_supervisor",
    "category_id": "cat_creative_03",
    "name": "Music Supervisor",
    "slug": "music-supervisor",
    "description": "Curates, clears, and synchronizes music soundtracks for visual media.",
    "capabilities": [
      "Curates, clears, and synchronizes music soundtracks for visual media."
    ],
    "typical_deliverables": [
      "Music Supervisor deliverable"
    ],
    "typical_services": [
      "Music Supervisor"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving music supervisor."
    ],
    "creative_methods": [
      "Curates, clears, and synchronizes music soundtracks for visual media."
    ],
    "output_types": [
      "Music Supervisor"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "stage_director",
    "category_id": "cat_creative_04",
    "name": "Stage Director / Theater Director",
    "slug": "stage-director",
    "description": "Directs actor performances and physical stagecraft.",
    "capabilities": [
      "Directs actor performances and physical stagecraft."
    ],
    "typical_deliverables": [
      "Stage Director / Theater Director deliverable"
    ],
    "typical_services": [
      "Stage Director / Theater Director"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving stage director / theater director."
    ],
    "creative_methods": [
      "Directs actor performances and physical stagecraft."
    ],
    "output_types": [
      "Stage Director / Theater Director"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "choreographer",
    "category_id": "cat_creative_04",
    "name": "Choreographer / Movement Director",
    "slug": "choreographer",
    "description": "Invents and structures expressive dance routines and body kinetics.",
    "capabilities": [
      "Invents and structures expressive dance routines and body kinetics."
    ],
    "typical_deliverables": [
      "Choreographer / Movement Director deliverable"
    ],
    "typical_services": [
      "Choreographer / Movement Director"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving choreographer / movement director."
    ],
    "creative_methods": [
      "Invents and structures expressive dance routines and body kinetics."
    ],
    "output_types": [
      "Choreographer / Movement Director"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "dramaturg",
    "category_id": "cat_creative_04",
    "name": "Dramaturg / Script Consultant",
    "slug": "dramaturg",
    "description": "Researches, contextualizes, and refines theatrical texts.",
    "capabilities": [
      "Researches, contextualizes, and refines theatrical texts."
    ],
    "typical_deliverables": [
      "Dramaturg / Script Consultant deliverable"
    ],
    "typical_services": [
      "Dramaturg / Script Consultant"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving dramaturg / script consultant."
    ],
    "creative_methods": [
      "Researches, contextualizes, and refines theatrical texts."
    ],
    "output_types": [
      "Dramaturg / Script Consultant"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "scenographer",
    "category_id": "cat_creative_04",
    "name": "Scenographer / Stage Designer",
    "slug": "scenographer",
    "description": "Conceives spatial volumes, interactive sets, and theatrical architecture.",
    "capabilities": [
      "Conceives spatial volumes, interactive sets, and theatrical architecture."
    ],
    "typical_deliverables": [
      "Scenographer / Stage Designer deliverable"
    ],
    "typical_services": [
      "Scenographer / Stage Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving scenographer / stage designer."
    ],
    "creative_methods": [
      "Conceives spatial volumes, interactive sets, and theatrical architecture."
    ],
    "output_types": [
      "Scenographer / Stage Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "lighting_designer",
    "category_id": "cat_creative_04",
    "name": "Lighting Designer",
    "slug": "lighting-designer",
    "description": "Engineers dramatic lighting moods and narrative illumination.",
    "capabilities": [
      "Engineers dramatic lighting moods and narrative illumination."
    ],
    "typical_deliverables": [
      "Lighting Designer deliverable"
    ],
    "typical_services": [
      "Lighting Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving lighting designer."
    ],
    "creative_methods": [
      "Engineers dramatic lighting moods and narrative illumination."
    ],
    "output_types": [
      "Lighting Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "actor_performer",
    "category_id": "cat_creative_04",
    "name": "Actor / Dancer / Stage Performer",
    "slug": "actor-performer",
    "description": "Physically and vocally embodies characters live on stage.",
    "capabilities": [
      "Physically and vocally embodies characters live on stage."
    ],
    "typical_deliverables": [
      "Actor / Dancer / Stage Performer deliverable"
    ],
    "typical_services": [
      "Actor / Dancer / Stage Performer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving actor / dancer / stage performer."
    ],
    "creative_methods": [
      "Physically and vocally embodies characters live on stage."
    ],
    "output_types": [
      "Actor / Dancer / Stage Performer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "circus_puppeteer",
    "category_id": "cat_creative_04",
    "name": "Circus Artist / Puppeteer",
    "slug": "circus-puppeteer",
    "description": "Masters aerial, acrobatic, or physical object manipulation.",
    "capabilities": [
      "Masters aerial, acrobatic, or physical object manipulation."
    ],
    "typical_deliverables": [
      "Circus Artist / Puppeteer deliverable"
    ],
    "typical_services": [
      "Circus Artist / Puppeteer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving circus artist / puppeteer."
    ],
    "creative_methods": [
      "Masters aerial, acrobatic, or physical object manipulation."
    ],
    "output_types": [
      "Circus Artist / Puppeteer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "illusionist_magician",
    "category_id": "cat_creative_04",
    "name": "Illusionist / Magic Designer",
    "slug": "illusionist-magician",
    "description": "Engineers perceptual mysteries and sensory illusions.",
    "capabilities": [
      "Engineers perceptual mysteries and sensory illusions."
    ],
    "typical_deliverables": [
      "Illusionist / Magic Designer deliverable"
    ],
    "typical_services": [
      "Illusionist / Magic Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving illusionist / magic designer."
    ],
    "creative_methods": [
      "Engineers perceptual mysteries and sensory illusions."
    ],
    "output_types": [
      "Illusionist / Magic Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "novelist_author",
    "category_id": "cat_creative_05",
    "name": "Novelist / Fiction Author",
    "slug": "novelist-author",
    "description": "Writes immersive long-form novels, essays, and speculative fiction.",
    "capabilities": [
      "Writes immersive long-form novels, essays, and speculative fiction."
    ],
    "typical_deliverables": [
      "Novelist / Fiction Author deliverable"
    ],
    "typical_services": [
      "Novelist / Fiction Author"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving novelist / fiction author."
    ],
    "creative_methods": [
      "Writes immersive long-form novels, essays, and speculative fiction."
    ],
    "output_types": [
      "Novelist / Fiction Author"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "poet",
    "category_id": "cat_creative_05",
    "name": "Poet / Lyricist",
    "slug": "poet",
    "description": "Crafts literary works focused on linguistic rhythm and sensory imagery.",
    "capabilities": [
      "Crafts literary works focused on linguistic rhythm and sensory imagery."
    ],
    "typical_deliverables": [
      "Poet / Lyricist deliverable"
    ],
    "typical_services": [
      "Poet / Lyricist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving poet / lyricist."
    ],
    "creative_methods": [
      "Crafts literary works focused on linguistic rhythm and sensory imagery."
    ],
    "output_types": [
      "Poet / Lyricist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "literary_translator",
    "category_id": "cat_creative_05",
    "name": "Literary Translator",
    "slug": "literary-translator",
    "description": "Translates literary works while preserving nuanced poetic resonance.",
    "capabilities": [
      "Translates literary works while preserving nuanced poetic resonance."
    ],
    "typical_deliverables": [
      "Literary Translator deliverable"
    ],
    "typical_services": [
      "Literary Translator"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving literary translator."
    ],
    "creative_methods": [
      "Translates literary works while preserving nuanced poetic resonance."
    ],
    "output_types": [
      "Literary Translator"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "editorial_director",
    "category_id": "cat_creative_05",
    "name": "Editorial Director / Commissioning Editor",
    "slug": "editorial-director",
    "description": "Curates the artistic catalog and editorial line for book collections.",
    "capabilities": [
      "Curates the artistic catalog and editorial line for book collections."
    ],
    "typical_deliverables": [
      "Editorial Director / Commissioning Editor deliverable"
    ],
    "typical_services": [
      "Editorial Director / Commissioning Editor"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving editorial director / commissioning editor."
    ],
    "creative_methods": [
      "Curates the artistic catalog and editorial line for book collections."
    ],
    "output_types": [
      "Editorial Director / Commissioning Editor"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "comic_manga_editor",
    "category_id": "cat_creative_05",
    "name": "Comics / Graphic Novel Editor",
    "slug": "comic-manga-editor",
    "description": "Mentors creators in sequential pacing, artwork, and narrative rhythm.",
    "capabilities": [
      "Mentors creators in sequential pacing, artwork, and narrative rhythm."
    ],
    "typical_deliverables": [
      "Comics / Graphic Novel Editor deliverable"
    ],
    "typical_services": [
      "Comics / Graphic Novel Editor"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving comics / graphic novel editor."
    ],
    "creative_methods": [
      "Mentors creators in sequential pacing, artwork, and narrative rhythm."
    ],
    "output_types": [
      "Comics / Graphic Novel Editor"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "book_cover_designer",
    "category_id": "cat_creative_05",
    "name": "Book Cover & Jacket Designer",
    "slug": "book-cover-designer",
    "description": "Designs striking cover identities and book typography.",
    "capabilities": [
      "Designs striking cover identities and book typography."
    ],
    "typical_deliverables": [
      "Book Cover & Jacket Designer deliverable"
    ],
    "typical_services": [
      "Book Cover & Jacket Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving book cover & jacket designer."
    ],
    "creative_methods": [
      "Designs striking cover identities and book typography."
    ],
    "output_types": [
      "Book Cover & Jacket Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "illustrator",
    "category_id": "cat_creative_06",
    "name": "Illustrator (Editorial, Media, Publishing)",
    "slug": "illustrator",
    "description": "Translates abstract ideas and editorial stories into visual imagery.",
    "capabilities": [
      "Translates abstract ideas and editorial stories into visual imagery."
    ],
    "typical_deliverables": [
      "Illustrator (Editorial, Media, Publishing) deliverable"
    ],
    "typical_services": [
      "Illustrator (Editorial, Media, Publishing)"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving illustrator (editorial, media, publishing)."
    ],
    "creative_methods": [
      "Translates abstract ideas and editorial stories into visual imagery."
    ],
    "output_types": [
      "Illustrator (Editorial, Media, Publishing)"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "comic_mangaka",
    "category_id": "cat_creative_06",
    "name": "Comic Artist / Manga Creator",
    "slug": "comic-mangaka",
    "description": "Tells sequential visual stories across dynamic panel layouts.",
    "capabilities": [
      "Tells sequential visual stories across dynamic panel layouts."
    ],
    "typical_deliverables": [
      "Comic Artist / Manga Creator deliverable"
    ],
    "typical_services": [
      "Comic Artist / Manga Creator"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving comic artist / manga creator."
    ],
    "creative_methods": [
      "Tells sequential visual stories across dynamic panel layouts."
    ],
    "output_types": [
      "Comic Artist / Manga Creator"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "comic_colorist_letterer",
    "category_id": "cat_creative_06",
    "name": "Comic Colorist & Letterer",
    "slug": "comic-colorist-letterer",
    "description": "Applies mood coloring, lighting, speech balloons, and lettering.",
    "capabilities": [
      "Applies mood coloring, lighting, speech balloons, and lettering."
    ],
    "typical_deliverables": [
      "Comic Colorist & Letterer deliverable"
    ],
    "typical_services": [
      "Comic Colorist & Letterer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving comic colorist & letterer."
    ],
    "creative_methods": [
      "Applies mood coloring, lighting, speech balloons, and lettering."
    ],
    "output_types": [
      "Comic Colorist & Letterer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "graphic_designer",
    "category_id": "cat_creative_06",
    "name": "Graphic Designer / Visual Designer",
    "slug": "graphic-designer",
    "description": "Translates strategic ideas into high-contrast visual systems across all media.",
    "capabilities": [
      "Translates strategic ideas into high-contrast visual systems across all media."
    ],
    "typical_deliverables": [
      "Graphic Designer / Visual Designer deliverable"
    ],
    "typical_services": [
      "Graphic Designer / Visual Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving graphic designer / visual designer."
    ],
    "creative_methods": [
      "Translates strategic ideas into high-contrast visual systems across all media."
    ],
    "output_types": [
      "Graphic Designer / Visual Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "concept_artist",
    "category_id": "cat_creative_06",
    "name": "Concept Artist / Visual Development",
    "slug": "concept-artist",
    "description": "Visualizes characters, futuristic vehicles, and keyframe environments.",
    "capabilities": [
      "Visualizes characters, futuristic vehicles, and keyframe environments."
    ],
    "typical_deliverables": [
      "Concept Artist / Visual Development deliverable"
    ],
    "typical_services": [
      "Concept Artist / Visual Development"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving concept artist / visual development."
    ],
    "creative_methods": [
      "Visualizes characters, futuristic vehicles, and keyframe environments."
    ],
    "output_types": [
      "Concept Artist / Visual Development"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "matte_painter",
    "category_id": "cat_creative_06",
    "name": "Matte Painter / Environment Artist",
    "slug": "matte-painter",
    "description": "Paints photorealistic digital environments and cinematic backdrops.",
    "capabilities": [
      "Paints photorealistic digital environments and cinematic backdrops."
    ],
    "typical_deliverables": [
      "Matte Painter / Environment Artist deliverable"
    ],
    "typical_services": [
      "Matte Painter / Environment Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving matte painter / environment artist."
    ],
    "creative_methods": [
      "Paints photorealistic digital environments and cinematic backdrops."
    ],
    "output_types": [
      "Matte Painter / Environment Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "type_designer",
    "category_id": "cat_creative_06",
    "name": "Typeface Designer / Typographer",
    "slug": "type-designer",
    "description": "Designs bespoke font families, typefaces, and custom lettering.",
    "capabilities": [
      "Designs bespoke font families, typefaces, and custom lettering."
    ],
    "typical_deliverables": [
      "Typeface Designer / Typographer deliverable"
    ],
    "typical_services": [
      "Typeface Designer / Typographer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving typeface designer / typographer."
    ],
    "creative_methods": [
      "Designs bespoke font families, typefaces, and custom lettering."
    ],
    "output_types": [
      "Typeface Designer / Typographer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "fashion_designer",
    "category_id": "cat_creative_07",
    "name": "Fashion / Apparel Designer",
    "slug": "fashion-designer",
    "description": "Envisions silhouettes, garment cuts, and seasonal apparel lines.",
    "capabilities": [
      "Envisions silhouettes, garment cuts, and seasonal apparel lines."
    ],
    "typical_deliverables": [
      "Fashion / Apparel Designer deliverable"
    ],
    "typical_services": [
      "Fashion / Apparel Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving fashion / apparel designer."
    ],
    "creative_methods": [
      "Envisions silhouettes, garment cuts, and seasonal apparel lines."
    ],
    "output_types": [
      "Fashion / Apparel Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "pattern_maker",
    "category_id": "cat_creative_07",
    "name": "Pattern Maker / Technical Modeler",
    "slug": "pattern-maker",
    "description": "Engineers 2D/3D precision patterns and garment construction blueprints.",
    "capabilities": [
      "Engineers 2D/3D precision patterns and garment construction blueprints."
    ],
    "typical_deliverables": [
      "Pattern Maker / Technical Modeler deliverable"
    ],
    "typical_services": [
      "Pattern Maker / Technical Modeler"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving pattern maker / technical modeler."
    ],
    "creative_methods": [
      "Engineers 2D/3D precision patterns and garment construction blueprints."
    ],
    "output_types": [
      "Pattern Maker / Technical Modeler"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "haute_couture_tailor",
    "category_id": "cat_creative_07",
    "name": "Haute Couture Tailor / Couturier",
    "slug": "haute-couture-tailor",
    "description": "Hand-constructs bespoke luxury garments and masterwork attire.",
    "capabilities": [
      "Hand-constructs bespoke luxury garments and masterwork attire."
    ],
    "typical_deliverables": [
      "Haute Couture Tailor / Couturier deliverable"
    ],
    "typical_services": [
      "Haute Couture Tailor / Couturier"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving haute couture tailor / couturier."
    ],
    "creative_methods": [
      "Hand-constructs bespoke luxury garments and masterwork attire."
    ],
    "output_types": [
      "Haute Couture Tailor / Couturier"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "textile_designer",
    "category_id": "cat_creative_07",
    "name": "Textile Designer / Materials Innovator",
    "slug": "textile-designer",
    "description": "Develops fabric weaves, technical textiles, prints, and raw textures.",
    "capabilities": [
      "Develops fabric weaves, technical textiles, prints, and raw textures."
    ],
    "typical_deliverables": [
      "Textile Designer / Materials Innovator deliverable"
    ],
    "typical_services": [
      "Textile Designer / Materials Innovator"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving textile designer / materials innovator."
    ],
    "creative_methods": [
      "Develops fabric weaves, technical textiles, prints, and raw textures."
    ],
    "output_types": [
      "Textile Designer / Materials Innovator"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "accessory_leather_designer",
    "category_id": "cat_creative_07",
    "name": "Accessory & Leathergoods Designer",
    "slug": "accessory-leather-designer",
    "description": "Designs bags, technical footwear, belts, and modular carry goods.",
    "capabilities": [
      "Designs bags, technical footwear, belts, and modular carry goods."
    ],
    "typical_deliverables": [
      "Accessory & Leathergoods Designer deliverable"
    ],
    "typical_services": [
      "Accessory & Leathergoods Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving accessory & leathergoods designer."
    ],
    "creative_methods": [
      "Designs bags, technical footwear, belts, and modular carry goods."
    ],
    "output_types": [
      "Accessory & Leathergoods Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "milliner_hatter",
    "category_id": "cat_creative_07",
    "name": "Milliner / Headwear Designer",
    "slug": "milliner-hatter",
    "description": "Crafts artisanal hats, tactical headwear, and ornate headpieces.",
    "capabilities": [
      "Crafts artisanal hats, tactical headwear, and ornate headpieces."
    ],
    "typical_deliverables": [
      "Milliner / Headwear Designer deliverable"
    ],
    "typical_services": [
      "Milliner / Headwear Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving milliner / headwear designer."
    ],
    "creative_methods": [
      "Crafts artisanal hats, tactical headwear, and ornate headpieces."
    ],
    "output_types": [
      "Milliner / Headwear Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "embroidery_feather_artist",
    "category_id": "cat_creative_07",
    "name": "Master Embroiderer / Feather Artist",
    "slug": "embroidery-feather-artist",
    "description": "Executes luxury embellishment, beadwork, and couture embroidery.",
    "capabilities": [
      "Executes luxury embellishment, beadwork, and couture embroidery."
    ],
    "typical_deliverables": [
      "Master Embroiderer / Feather Artist deliverable"
    ],
    "typical_services": [
      "Master Embroiderer / Feather Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving master embroiderer / feather artist."
    ],
    "creative_methods": [
      "Executes luxury embellishment, beadwork, and couture embroidery."
    ],
    "output_types": [
      "Master Embroiderer / Feather Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "trend_forecaster",
    "category_id": "cat_creative_07",
    "name": "Trend Forecaster / Cultural Strategist",
    "slug": "trend-forecaster",
    "description": "Analyzes sociological shifts to forecast future aesthetic codes.",
    "capabilities": [
      "Analyzes sociological shifts to forecast future aesthetic codes."
    ],
    "typical_deliverables": [
      "Trend Forecaster / Cultural Strategist deliverable"
    ],
    "typical_services": [
      "Trend Forecaster / Cultural Strategist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving trend forecaster / cultural strategist."
    ],
    "creative_methods": [
      "Analyzes sociological shifts to forecast future aesthetic codes."
    ],
    "output_types": [
      "Trend Forecaster / Cultural Strategist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "game_designer",
    "category_id": "cat_creative_08",
    "name": "Game Designer / Systems Architect",
    "slug": "game-designer",
    "description": "Invents gameplay mechanics, rule structures, and player loops.",
    "capabilities": [
      "Invents gameplay mechanics, rule structures, and player loops."
    ],
    "typical_deliverables": [
      "Game Designer / Systems Architect deliverable"
    ],
    "typical_services": [
      "Game Designer / Systems Architect"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving game designer / systems architect."
    ],
    "creative_methods": [
      "Invents gameplay mechanics, rule structures, and player loops."
    ],
    "output_types": [
      "Game Designer / Systems Architect"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "level_designer",
    "category_id": "cat_creative_08",
    "name": "Level Designer / Spatial Layout Artist",
    "slug": "level-designer",
    "description": "Builds game architecture, obstacle navigation, and encounter spaces.",
    "capabilities": [
      "Builds game architecture, obstacle navigation, and encounter spaces."
    ],
    "typical_deliverables": [
      "Level Designer / Spatial Layout Artist deliverable"
    ],
    "typical_services": [
      "Level Designer / Spatial Layout Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving level designer / spatial layout artist."
    ],
    "creative_methods": [
      "Builds game architecture, obstacle navigation, and encounter spaces."
    ],
    "output_types": [
      "Level Designer / Spatial Layout Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "narrative_designer",
    "category_id": "cat_creative_08",
    "name": "Narrative Designer / Game Writer",
    "slug": "narrative-designer",
    "description": "Writes branching questlines, character dialogues, and interactive lore.",
    "capabilities": [
      "Writes branching questlines, character dialogues, and interactive lore."
    ],
    "typical_deliverables": [
      "Narrative Designer / Game Writer deliverable"
    ],
    "typical_services": [
      "Narrative Designer / Game Writer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving narrative designer / game writer."
    ],
    "creative_methods": [
      "Writes branching questlines, character dialogues, and interactive lore."
    ],
    "output_types": [
      "Narrative Designer / Game Writer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "character_3d_artist",
    "category_id": "cat_creative_08",
    "name": "3D Character & Environment Artist",
    "slug": "character-3d-artist",
    "description": "Sculpts and textures 3D virtual models, assets, and game worlds.",
    "capabilities": [
      "Sculpts and textures 3D virtual models, assets, and game worlds."
    ],
    "typical_deliverables": [
      "3D Character & Environment Artist deliverable"
    ],
    "typical_services": [
      "3D Character & Environment Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving 3d character & environment artist."
    ],
    "creative_methods": [
      "Sculpts and textures 3D virtual models, assets, and game worlds."
    ],
    "output_types": [
      "3D Character & Environment Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "animator_2d_3d",
    "category_id": "cat_creative_08",
    "name": "2D / 3D Character Animator",
    "slug": "animator-2d-3d",
    "description": "Breathes kinematic life, weight, and fluid motion into models.",
    "capabilities": [
      "Breathes kinematic life, weight, and fluid motion into models."
    ],
    "typical_deliverables": [
      "2D / 3D Character Animator deliverable"
    ],
    "typical_services": [
      "2D / 3D Character Animator"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving 2d / 3d character animator."
    ],
    "creative_methods": [
      "Breathes kinematic life, weight, and fluid motion into models."
    ],
    "output_types": [
      "2D / 3D Character Animator"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "rigging_technical_artist",
    "category_id": "cat_creative_08",
    "name": "Rigging & Technical Artist",
    "slug": "rigging-technical-artist",
    "description": "Builds digital skeletons, deformation rigs, and physics pipelines.",
    "capabilities": [
      "Builds digital skeletons, deformation rigs, and physics pipelines."
    ],
    "typical_deliverables": [
      "Rigging & Technical Artist deliverable"
    ],
    "typical_services": [
      "Rigging & Technical Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving rigging & technical artist."
    ],
    "creative_methods": [
      "Builds digital skeletons, deformation rigs, and physics pipelines."
    ],
    "output_types": [
      "Rigging & Technical Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "voxel_pixel_artist",
    "category_id": "cat_creative_08",
    "name": "Voxel & Pixel Artist",
    "slug": "voxel-pixel-artist",
    "description": "Crafts stylized retro, isometric, or volumetric block art.",
    "capabilities": [
      "Crafts stylized retro, isometric, or volumetric block art."
    ],
    "typical_deliverables": [
      "Voxel & Pixel Artist deliverable"
    ],
    "typical_services": [
      "Voxel & Pixel Artist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving voxel & pixel artist."
    ],
    "creative_methods": [
      "Crafts stylized retro, isometric, or volumetric block art."
    ],
    "output_types": [
      "Voxel & Pixel Artist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "creative_technologist",
    "category_id": "cat_creative_08",
    "name": "Creative Technologist / Creative Coder",
    "slug": "creative-technologist",
    "description": "Bridges computational engineering, shaders, and interactive installation art.",
    "capabilities": [
      "Bridges computational engineering, shaders, and interactive installation art."
    ],
    "typical_deliverables": [
      "Creative Technologist / Creative Coder deliverable"
    ],
    "typical_services": [
      "Creative Technologist / Creative Coder"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving creative technologist / creative coder."
    ],
    "creative_methods": [
      "Bridges computational engineering, shaders, and interactive installation art."
    ],
    "output_types": [
      "Creative Technologist / Creative Coder"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "industrial_product_designer",
    "category_id": "cat_creative_09",
    "name": "Industrial & Product Designer",
    "slug": "industrial-product-designer",
    "description": "Designs physical consumer products, tech hardware, and tools.",
    "capabilities": [
      "Designs physical consumer products, tech hardware, and tools."
    ],
    "typical_deliverables": [
      "Industrial & Product Designer deliverable"
    ],
    "typical_services": [
      "Industrial & Product Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving industrial & product designer."
    ],
    "creative_methods": [
      "Designs physical consumer products, tech hardware, and tools."
    ],
    "output_types": [
      "Industrial & Product Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "furniture_designer",
    "category_id": "cat_creative_09",
    "name": "Furniture & Object Designer",
    "slug": "furniture-designer",
    "description": "Engineers ergonomic seating, modular tables, and interior fixtures.",
    "capabilities": [
      "Engineers ergonomic seating, modular tables, and interior fixtures."
    ],
    "typical_deliverables": [
      "Furniture & Object Designer deliverable"
    ],
    "typical_services": [
      "Furniture & Object Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving furniture & object designer."
    ],
    "creative_methods": [
      "Engineers ergonomic seating, modular tables, and interior fixtures."
    ],
    "output_types": [
      "Furniture & Object Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "interior_architect",
    "category_id": "cat_creative_09",
    "name": "Interior Architect / Spatial Designer",
    "slug": "interior-architect",
    "description": "Reimagines human-centric ergonomics and aesthetic environments.",
    "capabilities": [
      "Reimagines human-centric ergonomics and aesthetic environments."
    ],
    "typical_deliverables": [
      "Interior Architect / Spatial Designer deliverable"
    ],
    "typical_services": [
      "Interior Architect / Spatial Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving interior architect / spatial designer."
    ],
    "creative_methods": [
      "Reimagines human-centric ergonomics and aesthetic environments."
    ],
    "output_types": [
      "Interior Architect / Spatial Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "packaging_designer",
    "category_id": "cat_creative_09",
    "name": "Structural Packaging Designer",
    "slug": "packaging-designer",
    "description": "Conceives unboxing experiences, sustainable materials, and form factors.",
    "capabilities": [
      "Conceives unboxing experiences, sustainable materials, and form factors."
    ],
    "typical_deliverables": [
      "Structural Packaging Designer deliverable"
    ],
    "typical_services": [
      "Structural Packaging Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving structural packaging designer."
    ],
    "creative_methods": [
      "Conceives unboxing experiences, sustainable materials, and form factors."
    ],
    "output_types": [
      "Structural Packaging Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "olfactory_designer",
    "category_id": "cat_creative_09",
    "name": "Olfactory Designer (Perfumer / Nose)",
    "slug": "olfactory-designer",
    "description": "Formulates bespoke fragrances, atmospheric scents, and aroma profiles.",
    "capabilities": [
      "Formulates bespoke fragrances, atmospheric scents, and aroma profiles."
    ],
    "typical_deliverables": [
      "Olfactory Designer (Perfumer / Nose) deliverable"
    ],
    "typical_services": [
      "Olfactory Designer (Perfumer / Nose)"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving olfactory designer (perfumer / nose)."
    ],
    "creative_methods": [
      "Formulates bespoke fragrances, atmospheric scents, and aroma profiles."
    ],
    "output_types": [
      "Olfactory Designer (Perfumer / Nose)"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "culinary_food_designer",
    "category_id": "cat_creative_09",
    "name": "Culinary & Food Experience Designer",
    "slug": "culinary-food-designer",
    "description": "Sculpts textures, flavor architecture, and sensory dining aesthetics.",
    "capabilities": [
      "Sculpts textures, flavor architecture, and sensory dining aesthetics."
    ],
    "typical_deliverables": [
      "Culinary & Food Experience Designer deliverable"
    ],
    "typical_services": [
      "Culinary & Food Experience Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving culinary & food experience designer."
    ],
    "creative_methods": [
      "Sculpts textures, flavor architecture, and sensory dining aesthetics."
    ],
    "output_types": [
      "Culinary & Food Experience Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "landscape_architect",
    "category_id": "cat_creative_09",
    "name": "Landscape Architect / Urban Green Designer",
    "slug": "landscape-architect",
    "description": "Designs living botanical systems, ecological parks, and outdoor sanctuaries.",
    "capabilities": [
      "Designs living botanical systems, ecological parks, and outdoor sanctuaries."
    ],
    "typical_deliverables": [
      "Landscape Architect / Urban Green Designer deliverable"
    ],
    "typical_services": [
      "Landscape Architect / Urban Green Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving landscape architect / urban green designer."
    ],
    "creative_methods": [
      "Designs living botanical systems, ecological parks, and outdoor sanctuaries."
    ],
    "output_types": [
      "Landscape Architect / Urban Green Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "copywriter",
    "category_id": "cat_creative_10",
    "name": "Advertising Copywriter / Creative Conceptor",
    "slug": "copywriter",
    "description": "Crafts memorable slogans, campaign concepts, and persuasive copy.",
    "capabilities": [
      "Crafts memorable slogans, campaign concepts, and persuasive copy."
    ],
    "typical_deliverables": [
      "Advertising Copywriter / Creative Conceptor deliverable"
    ],
    "typical_services": [
      "Advertising Copywriter / Creative Conceptor"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving advertising copywriter / creative conceptor."
    ],
    "creative_methods": [
      "Crafts memorable slogans, campaign concepts, and persuasive copy."
    ],
    "output_types": [
      "Advertising Copywriter / Creative Conceptor"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "creative_director_ad",
    "category_id": "cat_creative_10",
    "name": "Creative Director (Advertising / Agency)",
    "slug": "creative-director-ad",
    "description": "Directs holistic multi-channel creative campaigns and brand vision.",
    "capabilities": [
      "Directs holistic multi-channel creative campaigns and brand vision."
    ],
    "typical_deliverables": [
      "Creative Director (Advertising / Agency) deliverable"
    ],
    "typical_services": [
      "Creative Director (Advertising / Agency)"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving creative director (advertising / agency)."
    ],
    "creative_methods": [
      "Directs holistic multi-channel creative campaigns and brand vision."
    ],
    "output_types": [
      "Creative Director (Advertising / Agency)"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "brand_identity_designer",
    "category_id": "cat_creative_10",
    "name": "Brand Identity & Design Strategist",
    "slug": "brand-identity-designer",
    "description": "Architects logos, brand design systems, and corporate design manuals.",
    "capabilities": [
      "Architects logos, brand design systems, and corporate design manuals."
    ],
    "typical_deliverables": [
      "Brand Identity & Design Strategist deliverable"
    ],
    "typical_services": [
      "Brand Identity & Design Strategist"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving brand identity & design strategist."
    ],
    "creative_methods": [
      "Architects logos, brand design systems, and corporate design manuals."
    ],
    "output_types": [
      "Brand Identity & Design Strategist"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "motion_designer",
    "category_id": "cat_creative_10",
    "name": "Motion Graphics Designer",
    "slug": "motion-designer",
    "description": "Animates 2D/3D kinetic graphics for UI, commercials, and title sequences.",
    "capabilities": [
      "Animates 2D/3D kinetic graphics for UI, commercials, and title sequences."
    ],
    "typical_deliverables": [
      "Motion Graphics Designer deliverable"
    ],
    "typical_services": [
      "Motion Graphics Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving motion graphics designer."
    ],
    "creative_methods": [
      "Animates 2D/3D kinetic graphics for UI, commercials, and title sequences."
    ],
    "output_types": [
      "Motion Graphics Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "ux_ui_product_designer",
    "category_id": "cat_creative_10",
    "name": "UX / UI Digital Product Designer",
    "slug": "ux-ui-product-designer",
    "description": "Architects interactive design systems, user flows, and digital interfaces.",
    "capabilities": [
      "Architects interactive design systems, user flows, and digital interfaces."
    ],
    "typical_deliverables": [
      "UX / UI Digital Product Designer deliverable"
    ],
    "typical_services": [
      "UX / UI Digital Product Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving ux / ui digital product designer."
    ],
    "creative_methods": [
      "Architects interactive design systems, user flows, and digital interfaces."
    ],
    "output_types": [
      "UX / UI Digital Product Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "architect",
    "category_id": "cat_creative_11",
    "name": "Architect / Structural Designer",
    "slug": "architect",
    "description": "Conceives architectural building blueprints, structures, and facades.",
    "capabilities": [
      "Conceives architectural building blueprints, structures, and facades."
    ],
    "typical_deliverables": [
      "Architect / Structural Designer deliverable"
    ],
    "typical_services": [
      "Architect / Structural Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving architect / structural designer."
    ],
    "creative_methods": [
      "Conceives architectural building blueprints, structures, and facades."
    ],
    "output_types": [
      "Architect / Structural Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "heritage_architect",
    "category_id": "cat_creative_11",
    "name": "Heritage & Restoration Architect",
    "slug": "heritage-architect",
    "description": "Restores and adapts historical landmarks and cultural monuments.",
    "capabilities": [
      "Restores and adapts historical landmarks and cultural monuments."
    ],
    "typical_deliverables": [
      "Heritage & Restoration Architect deliverable"
    ],
    "typical_services": [
      "Heritage & Restoration Architect"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving heritage & restoration architect."
    ],
    "creative_methods": [
      "Restores and adapts historical landmarks and cultural monuments."
    ],
    "output_types": [
      "Heritage & Restoration Architect"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "museum_scenographer",
    "category_id": "cat_creative_11",
    "name": "Museum Scenographer / Exhibition Designer",
    "slug": "museum-scenographer",
    "description": "Choreographs visitor journeys, spatial storytelling, and artifact displays.",
    "capabilities": [
      "Choreographs visitor journeys, spatial storytelling, and artifact displays."
    ],
    "typical_deliverables": [
      "Museum Scenographer / Exhibition Designer deliverable"
    ],
    "typical_services": [
      "Museum Scenographer / Exhibition Designer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving museum scenographer / exhibition designer."
    ],
    "creative_methods": [
      "Choreographs visitor journeys, spatial storytelling, and artifact displays."
    ],
    "output_types": [
      "Museum Scenographer / Exhibition Designer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "exhibition_curator",
    "category_id": "cat_creative_11",
    "name": "Exhibition Curator",
    "slug": "exhibition-curator",
    "description": "Curates thematic art exhibitions and commissions visionary artists.",
    "capabilities": [
      "Curates thematic art exhibitions and commissions visionary artists."
    ],
    "typical_deliverables": [
      "Exhibition Curator deliverable"
    ],
    "typical_services": [
      "Exhibition Curator"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving exhibition curator."
    ],
    "creative_methods": [
      "Curates thematic art exhibitions and commissions visionary artists."
    ],
    "output_types": [
      "Exhibition Curator"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "video_journalist",
    "category_id": "cat_creative_12",
    "name": "Video Journalist / Documentary Producer",
    "slug": "video-journalist",
    "description": "Films, reports, and edits investigative short-form stories.",
    "capabilities": [
      "Films, reports, and edits investigative short-form stories."
    ],
    "typical_deliverables": [
      "Video Journalist / Documentary Producer deliverable"
    ],
    "typical_services": [
      "Video Journalist / Documentary Producer"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving video journalist / documentary producer."
    ],
    "creative_methods": [
      "Films, reports, and edits investigative short-form stories."
    ],
    "output_types": [
      "Video Journalist / Documentary Producer"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "podcast_creator",
    "category_id": "cat_creative_12",
    "name": "Podcast Producer / Audio Storyteller",
    "slug": "podcast-creator",
    "description": "Writes, records, and sound-designs narrative audio series.",
    "capabilities": [
      "Writes, records, and sound-designs narrative audio series."
    ],
    "typical_deliverables": [
      "Podcast Producer / Audio Storyteller deliverable"
    ],
    "typical_services": [
      "Podcast Producer / Audio Storyteller"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving podcast producer / audio storyteller."
    ],
    "creative_methods": [
      "Writes, records, and sound-designs narrative audio series."
    ],
    "output_types": [
      "Podcast Producer / Audio Storyteller"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "web_video_creator",
    "category_id": "cat_creative_12",
    "name": "Digital Video Creator / Show Host",
    "slug": "web-video-creator",
    "description": "Produces and hosts episodic educational or cultural video series.",
    "capabilities": [
      "Produces and hosts episodic educational or cultural video series."
    ],
    "typical_deliverables": [
      "Digital Video Creator / Show Host deliverable"
    ],
    "typical_services": [
      "Digital Video Creator / Show Host"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving digital video creator / show host."
    ],
    "creative_methods": [
      "Produces and hosts episodic educational or cultural video series."
    ],
    "output_types": [
      "Digital Video Creator / Show Host"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  },
  {
    "id": "press_cartoonist",
    "category_id": "cat_creative_12",
    "name": "Editorial Cartoonist / Satirical Illustrator",
    "slug": "press-cartoonist",
    "description": "Distills global affairs into punchy, thought-provoking satire.",
    "capabilities": [
      "Distills global affairs into punchy, thought-provoking satire."
    ],
    "typical_deliverables": [
      "Editorial Cartoonist / Satirical Illustrator deliverable"
    ],
    "typical_services": [
      "Editorial Cartoonist / Satirical Illustrator"
    ],
    "industries": [
      "Arts & Culture",
      "Creative Industries",
      "Media & Entertainment",
      "Education",
      "Business & Organizations"
    ],
    "business_problems": [
      "Creative production or specialist craft requirement involving editorial cartoonist / satirical illustrator."
    ],
    "creative_methods": [
      "Distills global affairs into punchy, thought-provoking satire."
    ],
    "output_types": [
      "Editorial Cartoonist / Satirical Illustrator"
    ],
    "status": "active",
    "created_at": "2026-01-01T00:00:00.000Z",
    "updated_at": "2026-01-01T00:00:00.000Z"
  }
];
