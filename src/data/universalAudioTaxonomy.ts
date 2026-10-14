export type AudioTaxonomyNode = {
  id: string;
  title: string;
  children?: AudioTaxonomyNode[];
  elements?: string[];
};

const genreFamilies: AudioTaxonomyNode[] = [
  { id:'classical', title:'Classical / Art Music', children:['Medieval','Renaissance','Baroque','Classical Period','Romantic','Impressionist','Modern Classical','Contemporary Classical','Minimalism','Neoclassical'].map((title,i)=>({id:'classical-'+i,title})) },
  { id:'blues', title:'Blues', children:['Delta Blues','Chicago Blues','Texas Blues','Piedmont Blues','Electric Blues','Jump Blues','Blues Rock','Soul Blues','Contemporary Blues'].map((title,i)=>({id:'blues-'+i,title})) },
  { id:'jazz', title:'Jazz', children:['Traditional Jazz','Swing','Bebop','Hard Bop','Cool Jazz','Modal Jazz','Free Jazz','Avant-Garde Jazz','Jazz Fusion','Jazz Funk','Soul Jazz','Acid Jazz','Smooth Jazz','Latin Jazz','Afro-Cuban Jazz','Brazilian Jazz','Spiritual Jazz','Nu Jazz','Jazztronica','Experimental Jazz'].map((title,i)=>({id:'jazz-'+i,title})) },
  { id:'soul-rnb', title:'Soul / R&B', children:['Classic R&B','Soul','Deep Soul','Southern Soul','Northern Soul','Psychedelic Soul','Neo Soul','Alternative R&B','Contemporary R&B','New Jack Swing','Hip-Hop Soul','Quiet Storm','Future R&B','Trap Soul','Dark R&B','Afro R&B','Experimental R&B'].map((title,i)=>({id:'rnb-'+i,title})) },
  { id:'funk', title:'Funk', children:['P-Funk','Deep Funk','Boogie','Electro-Funk','G-Funk','Funk Rock','Jazz Funk','Modern Funk','Nu Funk'].map((title,i)=>({id:'funk-'+i,title})) },
  { id:'pop', title:'Pop', children:['Classic Pop','Synth Pop','Art Pop','Dream Pop','Indie Pop','Electropop','Hyperpop','Bedroom Pop','Alternative Pop','Dance Pop','Experimental Pop'].map((title,i)=>({id:'pop-'+i,title})) },
  { id:'hip-hop', title:'Hip-Hop / Rap', children:['Golden Age Hip-Hop','East Coast Hip-Hop','West Coast Hip-Hop','Southern Hip-Hop','Alternative Hip-Hop','Abstract Hip-Hop','Underground Hip-Hop','Lo-Fi Hip-Hop','Cloud Rap','Emo Rap','Conscious Hip-Hop','Experimental Hip-Hop'].map((title,i)=>({id:'hiphop-'+i,title})) },
  { id:'rock', title:'Rock', children:['Classic Rock','Blues Rock','Hard Rock','Alternative Rock','Indie Rock','Psychedelic Rock','Progressive Rock','Post-Rock','Garage Rock','Grunge','Shoegaze','Math Rock'].map((title,i)=>({id:'rock-'+i,title})) },
  { id:'punk', title:'Punk', children:['Punk Rock','Hardcore Punk','Post-Punk','Pop Punk','Skate Punk','Emo','Screamo','Crust Punk','Noise Punk'].map((title,i)=>({id:'punk-'+i,title})) },
  { id:'metal', title:'Metal', children:['Heavy Metal','Thrash Metal','Death Metal','Black Metal','Doom Metal','Progressive Metal','Metalcore','Nu Metal','Industrial Metal','Symphonic Metal','Post-Metal'].map((title,i)=>({id:'metal-'+i,title})) },
  { id:'country', title:'Country / Americana', children:['Traditional Country','Honky Tonk','Outlaw Country','Country Rock','Bluegrass','Alt-Country','Americana','Country Pop','Southern Gothic'].map((title,i)=>({id:'country-'+i,title})) },
  { id:'folk', title:'Folk / Roots', children:['Traditional Folk','Contemporary Folk','Indie Folk','Folk Rock','Singer-Songwriter','Celtic Folk','Nordic Folk','Roots Music','Acoustic Folk'].map((title,i)=>({id:'folk-'+i,title})) },
  { id:'electronic', title:'Electronic / EDM', children:['House','Deep House','Tech House','Progressive House','Electro House','Future House','Techno','Minimal Techno','Trance','Drum and Bass','Jungle','Breakbeat','Garage','UK Garage','Dubstep','Future Bass','Ambient','Downtempo','IDM','Glitch','Synthwave','Vaporwave','Electronica'].map((title,i)=>({id:'electronic-'+i,title})) },
  { id:'reggae', title:'Reggae / Dub / Dancehall', children:['Roots Reggae','Rocksteady','Lovers Rock','Dub','Digital Reggae','Dancehall','Reggae Fusion','Dubstep Reggae'].map((title,i)=>({id:'reggae-'+i,title})) },
  { id:'african', title:'African Music', children:['Afrobeat','Afropop','Afrofusion','Highlife','Hiplife','Juju','Fuji','Soukous','Ndombolo','Congolese Rumba','Makossa','Bikutsi','Assiko','Coupé-Décalé','Amapiano','Kwaito','Gqom','Benga','Singeli','Bongo Flava','Raï','Gnawa','Desert Blues'].map((title,i)=>({id:'africa-'+i,title})) },
  { id:'latin-caribbean', title:'Latin / Caribbean', children:['Salsa','Son Cubano','Mambo','Cha-Cha-Cha','Bolero','Bachata','Merengue','Reggaeton','Latin Trap','Cumbia','Tango','Bossa Nova','Samba','MPB','Calypso','Soca','Zouk','Kompa','Dancehall Fusion'].map((title,i)=>({id:'latin-'+i,title})) },
  { id:'middle-east', title:'Middle East / Maghreb', children:['Arabic Classical','Arabic Pop','Levantine','Gulf Music','Egyptian','Andalusian','Chaabi','Raï','Gnawa','Amazigh','Persian','Turkish','Dabke'].map((title,i)=>({id:'middleeast-'+i,title})) },
  { id:'south-asian', title:'South Asian', children:['Hindustani Classical','Carnatic','Bollywood','Bhangra','Desi Pop','Desi Hip-Hop','Qawwali','Ghazal','Sufi','Raga Fusion','Indian Electronic'].map((title,i)=>({id:'southasian-'+i,title})) },
  { id:'east-southeast-asian', title:'East / Southeast Asian', children:['J-Pop','City Pop','K-Pop','C-Pop','Mandopop','T-Pop','V-Pop','Traditional Japanese','Traditional Chinese','Traditional Korean','Gamelan','Indonesian Pop','Thai Pop','Filipino Pop'].map((title,i)=>({id:'eastasia-'+i,title})) },
  { id:'oceanian', title:'Oceania / Pacific', children:['Polynesian','Melanesian','Micronesian','Pacific Pop','Reggae Pacific','Australian Indigenous','New Zealand Roots'].map((title,i)=>({id:'oceania-'+i,title})) },
  { id:'religious', title:'Religious / Spiritual', children:['Gospel','Contemporary Gospel','Traditional Gospel','Christian Worship','Spiritual Jazz','Sufi','Qawwali','Chant','Gregorian','Ambient Spiritual','Sacred Classical'].map((title,i)=>({id:'spiritual-'+i,title})) },
  { id:'cinematic', title:'Cinematic / Soundtrack', children:['Epic','Orchestral','Hybrid Orchestral','Trailer','Ambient Cinematic','Dark Cinematic','Sci-Fi','Fantasy','Horror','Action','Drama','Documentary','Game Music','Anime Score'].map((title,i)=>({id:'cinematic-'+i,title})) },
  { id:'experimental', title:'Experimental / Avant-Garde', children:['Atonal','Electroacoustic','Musique Concrète','Noise','Drone','Free Improvisation','Sound Art','Spectral','Microtonal','Glitch Experimental','Generative Music'].map((title,i)=>({id:'experimental-'+i,title})) },
  { id:'internet', title:'Internet / Contemporary Microgenres', children:['Phonk','Drift Phonk','Sigilkore','Digicore','Hyperpop','Rage','Jersey Club','Plugg','Pluggnb','Cloud Rap','Emo Trap','Dark Ambient','Lo-Fi','Chillhop','Wave','Hardwave','Breakcore','Dariacore','Mashcore'].map((title,i)=>({id:'internet-'+i,title})) }
];

const drumRoots: AudioTaxonomyNode[] = [
  {id:'boom-bap',title:'BOOM BAP',children:[
    {id:'classic',title:'Classic Boom Bap',elements:['Kick','Snare','Ghost Snare','Rimshot','Closed Hi-Hat','Open Hi-Hat','Ride','Crash','Breakbeat','Drum Break','Sampled Drums','Live Drums','Layered Drums','Percussion Loop']},
    {id:'east-coast',title:'East Coast Boom Bap',elements:['Dusty Kick','Dusty Snare','Vinyl Hat','Break Chop','Soul Sample','Jazz Sample']},
    {id:'jazz-boom-bap',title:'Jazz Boom Bap',elements:['Jazz Piano','Rhodes','Upright Bass','Saxophone','Trumpet','Vibraphone']},
    {id:'soul-boom-bap',title:'Soul Boom Bap',elements:['Soul Piano','Electric Piano','Organ','Soul Guitar','Sample Chords']},
    {id:'funk-boom-bap',title:'Funk Boom Bap',elements:['Funk Drums','Clavinet','Funk Guitar','Horn Section','Bass Groove']},
    {id:'dark-boom-bap',title:'Dark Boom Bap',elements:['Dark Piano','Minor Chords','Low Strings','Dark Texture','Cinematic Hit']},
    {id:'experimental-boom-bap',title:'Experimental Boom Bap',elements:['Glitch Drums','Granular Texture','Atonal Sample','Unusual Percussion']},
    {id:'lofi-boom-bap',title:'Lo-Fi Boom Bap',elements:['Vinyl Crackle','Tape Noise','Dusty Piano','Lo-Fi Drums','Warm Bass']},
    {id:'cinematic-boom-bap',title:'Cinematic Boom Bap',elements:['Orchestral Hit','Cinematic Strings','Choir Texture','Trailer Percussion']},
    {id:'underground-boom-bap',title:'Underground Boom Bap',elements:['Raw Drums','Rimshot','808 Layer','Dark Sample']},
    {id:'golden-age',title:'Golden Age Boom Bap',elements:['Breakbeat','Sample Chop','Scratch Texture','Classic Snare']},
    {id:'abstract-boom-bap',title:'Abstract Boom Bap',elements:['Odd-Meter Sample','Abstract Texture','Free Jazz Sample','Experimental Drum']},
  ]},
  {id:'trap',title:'TRAP',children:[
    {id:'classic-trap',title:'Classic Trap',elements:['808 Kick','Trap Kick','Snare','Clap','Closed Hi-Hat','Open Hi-Hat','Hi-Hat Roll','Triplet Hat','Sixteenth Hat','Thirty-Second Hat','Hat Stutter','Percussion Roll','Snare Roll','Crash','Bell','Cowbell','Tom','Reverse Percussion','Impact','Transition Percussion']},
    {id:'dark-trap',title:'Dark Trap',elements:['Distorted 808','Dark Bell','Dark Piano','Low Strings','Reverse Texture']},
    {id:'melodic-trap',title:'Melodic Trap',elements:['Piano Melody','Guitar Melody','Bell Melody','Pluck Melody','Vocal Texture']},
    {id:'ambient-trap',title:'Ambient Trap',elements:['Airy Pad','Atmosphere','Reversed Piano','Wide Texture','Long Reverb']},
    {id:'soul-trap',title:'Soul Trap',elements:['Rhodes','Soul Piano','Warm Pad','Guitar','Soul Vocal Texture']},
    {id:'trap-soul',title:'Trap Soul',elements:['Rhodes Chords','808 Bass','R&B Lead','Vocal Texture','Warm Keys']},
    {id:'rage',title:'Rage Trap',elements:['Rage Lead','Synth Pluck','Distorted 808','Aggressive Hat Roll','Digital Texture']},
    {id:'experimental-trap',title:'Experimental Trap',elements:['Glitch Hat','Granular Melody','Atonal Texture','Unusual Percussion']},
    {id:'cinematic-trap',title:'Cinematic Trap',elements:['Orchestral Strings','Choir','Cinematic Hit','Trailer Bass']},
    {id:'orchestral-trap',title:'Orchestral Trap',elements:['Cello','Violin','Brass','Orchestral Piano','Sub Bass']},
    {id:'pop-trap',title:'Pop Trap',elements:['Pop Piano','Synth Lead','Clean Guitar','Clap','Bright Pad']},
    {id:'latin-trap',title:'Latin Trap',elements:['Latin Percussion','Nylon Guitar','Brass','808','Pluck']},
    {id:'afro-trap',title:'Afro Trap',elements:['Shaker','Conga','Bongo','Kalimba','808','Afro Guitar']},
    {id:'edm-trap',title:'EDM Trap',elements:['Festival Synth','Build FX','Drop Bass','Electronic Percussion']},
    {id:'detroit-trap',title:'Detroit Trap',elements:['Dry Drums','Bouncy Bass','Short Piano','Minimal Lead']},
    {id:'southern-trap',title:'Southern Trap',elements:['Heavy 808','Bell','Organ','Dark Piano','Snare']},
    {id:'cloud-trap',title:'Cloud Trap',elements:['Airy Pad','Dreamy Lead','Soft 808','Wide Reverb']},
    {id:'underground-trap',title:'Underground Trap',elements:['Raw 808','Dry Hat','Dark Texture','Minimal Melody']}
  ]},
  {id:'drill',title:'DRILL',children:[
    {id:'chicago-drill',title:'Chicago Drill',elements:['Drill Kick','808','Snare','Closed Hat','Hat Roll','Dark Piano','Bell']},
    {id:'uk-drill',title:'UK Drill',elements:['Sliding 808','Drill Kick','Syncopated Snare','Triplet Hat','Dark Piano','Choir']},
    {id:'brooklyn-drill',title:'Brooklyn Drill',elements:['Sliding 808','Drill Kick','Clap','Hat Roll','Bell','Sample']},
    {id:'ny-drill',title:'New York Drill',elements:['Sliding Bass','Kick','Snare','Hat Roll','Dark Melody']},
    {id:'jersey-drill',title:'Jersey Drill',elements:['Club Kick','Percussion','Bass Slide','Vocal Chop','Stutter']},
    {id:'afro-drill',title:'Afro Drill',elements:['808','Shaker','Conga','Bongo','Afro Guitar','Kalimba']},
    {id:'jazz-drill',title:'Jazz Drill',elements:['Jazz Piano','Saxophone','Upright Bass','808','Drill Hats']},
    {id:'melodic-drill',title:'Melodic Drill',elements:['Piano','Guitar','Bell','Pad','Sliding 808']},
    {id:'dark-drill',title:'Dark Drill',elements:['Dark Piano','Low Strings','Distorted 808','Dark Texture']},
    {id:'ambient-drill',title:'Ambient Drill',elements:['Atmosphere','Airy Pad','Reversed Melody','Wide Texture']},
    {id:'experimental-drill',title:'Experimental Drill',elements:['Glitch Drums','Granular Texture','Atonal Melody','Unusual Percussion']},
    {id:'sample-drill',title:'Sample Drill',elements:['Sample Chop','Vinyl Texture','Soul Sample','Jazz Sample']},
    {id:'cinematic-drill',title:'Cinematic Drill',elements:['Orchestral Strings','Choir','Cinematic Hit','Sub Bass']}
  ]},
  {id:'afrobeat',title:'AFROBEAT',children:[
    {id:'classic-afrobeat',title:'Classic Afrobeat',elements:['Kick','Snare','Shaker','Congas','Talking Drum','Guitar','Bass','Horn Section']},
    {id:'afropop',title:'Afropop',elements:['Kick','Clap','Shaker','Percussion','Guitar','Keys','Synth Bass']},
    {id:'afrofusion',title:'Afrofusion',elements:['Shaker','Conga','Bongo','Kalimba','Guitar','Piano','Synth']},
    {id:'afro-soul',title:'Afro Soul',elements:['Rhodes','Soul Piano','Guitar','Warm Bass','Shaker']},
    {id:'afro-rnb',title:'Afro R&B',elements:['Rhodes','Electric Piano','808','Shaker','Soft Guitar','Pad']},
    {id:'afro-trap',title:'Afro Trap',elements:['808','Shaker','Conga','Bongo','Trap Hat','Afro Guitar']},
    {id:'afro-house',title:'Afro House',elements:['Four-on-the-Floor Kick','Shaker','Conga','Percussion','Synth Bass','Vocal Texture']},
    {id:'afro-tech',title:'Afro Tech',elements:['Tech Kick','Percussion Loop','Synth','Sub Bass','FX']},
    {id:'amapiano-fusion',title:'Amapiano Fusion',elements:['Log Drum','Shaker','Percussion','Piano','Synth','Bass']},
    {id:'highlife-fusion',title:'Highlife Fusion',elements:['Highlife Guitar','Bass','Shaker','Bell','Horn']},
    {id:'makossa-fusion',title:'Makossa Fusion',elements:['Makossa Guitar','Bass','Shaker','Percussion','Keys']},
    {id:'soukous-fusion',title:'Soukous Fusion',elements:['Sebene Guitar','Bass','Shaker','Percussion','Keys']},
    {id:'afro-jazz',title:'Afro Jazz',elements:['Saxophone','Trumpet','Piano','Upright Bass','Percussion']},
    {id:'afro-funk',title:'Afro Funk',elements:['Funk Guitar','Clavinet','Bass','Horn','Percussion']},
    {id:'afro-gospel',title:'Afro Gospel',elements:['Piano','Organ','Choir','Bass','Shaker','Congas']},
    {id:'afro-electronic',title:'Afro Electronic',elements:['Synth','Electronic Kick','Percussion','Sub Bass','FX']},
    {id:'afro-drill',title:'Afro Drill',elements:['Sliding 808','Shaker','Conga','Bongo','Drill Hat','Afro Melody']}
  ]}
];

export const AUDIO_TAXONOMY = { drumRoots, genreFamilies };

export const HARMONIC_LANGUAGES = ['Major','Minor','Harmonic Minor','Melodic Minor','Dorian','Phrygian','Lydian','Mixolydian','Locrian','Pentatonic','Blues','Whole Tone','Chromatic','Modal','Microtonal','Quartal','Quintal','Polychordal','Dissonant','Atonal'];
export const MELODIC_BEHAVIORS = ['Repetitive','Loop-Based','Arpeggiated','Legato','Staccato','Ostinato','Call-and-Response','Counterpoint','Counter-Melody','Rising','Falling','Ascending','Descending','Cyclic','Improvised','Ornamental','Minimal','Dense','Sparse','Polyrhythmic','Syncopated','Modal','Chromatic','Pentatonic','Microtonal'];
export const TEXTURES = ['Clean','Warm','Cold','Dry','Wet','Analog','Digital','Lo-Fi','Hi-Fi','Saturated','Distorted','Granular','Metallic','Organic','Airy','Dense','Thin','Wide','Narrow','Dark','Bright','Dusty','Vinyl','Tape','Glitch','Atmospheric'];
export const SPATIAL_CHARACTER = ['Mono','Narrow Stereo','Wide Stereo','Ultra Wide','Centered','Front','Rear','Surround','Immersive','Binaural','Dry Room','Small Room','Large Room','Hall','Cathedral','Chamber','Outdoor','Underground','Space','Infinite / Ambient'];
export const EFFECTS = ['Room Reverb','Hall Reverb','Plate Reverb','Spring Reverb','Chamber Reverb','Short Delay','Long Delay','Ping-Pong Delay','Tape Delay','Chorus','Flanger','Phaser','Vibrato','Saturation','Overdrive','Fuzz','Bitcrush','Low-Pass Filter','High-Pass Filter','Band-Pass Filter','Notch Filter','Stutter','Reverse','Time Stretch','Granular','Glitch'];
export const MUSICAL_MOODS = ['Dark','Bright','Dreamy','Emotional','Melancholic','Euphoric','Romantic','Aggressive','Peaceful','Spiritual','Mysterious','Nostalgic','Futuristic','Cosmic','Ethereal','Cinematic','Hypnotic','Intimate','Meditative','Energetic','Tense','Suspenseful','Playful','Luxurious','Raw','Organic','Mechanical'];
export const ASSET_TYPES = ['Drum Loop','Drum One-Shot','Percussion Loop','Percussion One-Shot','808','Bass Loop','Bass One-Shot','Chord Loop','Chord One-Shot','Melody Loop','Melody One-Shot','Counter-Melody','Arpeggio','Pad','Texture','Atmosphere','FX','Vocal Texture','Vocal One-Shot','Instrument Loop','Full Instrumental Loop','MIDI Pattern','Sample','Preset'];
export const INSTRUMENT_FAMILIES = {
  'Keyboard':['Acoustic Piano','Grand Piano','Upright Piano','Electric Piano','Rhodes','Wurlitzer','Clavinet','Organ','Hammond Organ','Church Organ','Synthesizer','Modular Synthesizer','FM Synthesizer','Analog Synthesizer','Digital Synthesizer'],
  'Strings':['Acoustic Guitar','Electric Guitar','Nylon Guitar','Steel Guitar','Bass Guitar','Violin','Viola','Cello','Double Bass','Harp','Kora','Sitar','Oud','Shamisen','Koto','Erhu'],
  'Winds':['Flute','Pan Flute','Saxophone','Alto Saxophone','Tenor Saxophone','Baritone Saxophone','Trumpet','Trombone','French Horn','Clarinet','Oboe','Bassoon'],
  'Melodic Percussion':['Marimba','Vibraphone','Xylophone','Glockenspiel','Kalimba','Mbira','Balafon','Music Box','Bells','Chimes'],
  'Bass':['Double Bass','Upright Bass','Acoustic Bass Guitar','P-Bass','Jazz Bass','Fretless Bass','Slap Bass','Analog Bass','FM Bass','Wavetable Bass','Modular Bass','808','Sub Bass','Reese Bass','Neuro Bass','Distorted Bass','Glitch Bass']
};
