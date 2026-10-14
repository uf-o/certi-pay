export type AudioGrammar = {
  root: string;
  rhythm: string[];
  groove: string[];
  bass: string[];
  arrangement: string[];
  harmonic: string[];
  melodic: string[];
  instrumentation: string[];
  texture: string[];
  spatial: string[];
};

export type GenreGrammar = {
  family: string;
  harmonic: string[];
  melodic: string[];
  characteristicInstruments: string[];
  motifBehavior: string[];
  avoid: string[];
};

export const AUDIO_DESIGN_GRAMMAR_VERSION = 'AUDIO-DESIGN-GRAMMAR-v1';

export const DRUM_ROOT_GRAMMAR: Record<string, AudioGrammar> = {
  'BOOM BAP': {
    root: 'BOOM BAP',
    rhythm: ['swung breakbeat pocket', 'humanized kick/snare microtiming', 'ghost-note detail', 'sample-chopped drum phrasing'],
    groove: ['behind-the-grid pocket', 'syncopated accents', 'offbeat hats', 'breakbeat repetition with variation'],
    bass: ['warm low-mid bass', 'bass locked to kick pocket', 'short syncopated phrases', 'restrained sub extension'],
    arrangement: ['sample-led intro', 'loop establishment', 'variation through chopping', 'stripped bridge', 'layered final return'],
    harmonic: ['sample-derived chord color', 'jazz/soul extensions when compatible', 'minor and modal colors'],
    melodic: ['short sampled motifs', 'call-and-response', 'chopped phrases', 'counter-melody'],
    instrumentation: ['piano', 'Rhodes', 'jazz guitar', 'soul samples', 'electric bass', 'horn fragments'],
    texture: ['dusty', 'tape-saturated', 'vinyl-like', 'warm', 'slightly imperfect'],
    spatial: ['centered drums', 'controlled stereo samples', 'short room ambience']
  },
  'TRAP': {
    root: 'TRAP',
    rhythm: ['half-time drum identity', 'precise kick placement', 'rapid hi-hat subdivisions', 'triplet rolls', 'hat stutters'],
    groove: ['negative space', 'stop-and-go phrasing', 'velocity variation', '808-driven rhythmic punctuation'],
    bass: ['808/sub-bass as structural voice', 'pitch slides', 'glides', 'long sustains contrasted with short hits'],
    arrangement: ['sparse intro', 'full groove entry', 'layered development', 'half-time breakdown', 'beat drop', 'stacked final chorus'],
    harmonic: ['minor/modal colors', 'dark suspended tones', 'simple progressions with rich voicings'],
    melodic: ['short hypnotic motifs', 'arpeggiation', 'counter-melody', 'rising transitions'],
    instrumentation: ['808', 'crystal bells', 'Rhodes', 'synth pads', 'plucks', 'choir-like synth textures'],
    texture: ['wide', 'airy', 'glossy', 'soft saturation', 'deep sub'],
    spatial: ['wide upper layers', 'centered low end', 'large atmospheric depth']
  },
  'DRILL': {
    root: 'DRILL',
    rhythm: ['syncopated kicks', 'offbeat snare logic', 'triplet hats', 'irregular accents', 'rhythmic displacement'],
    groove: ['negative space', 'uneven accent cycles', 'stop-start tension', 'forward-pulling 808 movement'],
    bass: ['sliding 808', 'pitch movement', 'short glides', 'rhythmic bass answers'],
    arrangement: ['minimal opening', 'tension-building groove', 'melodic development', 'reduced bridge', 'hard return'],
    harmonic: ['minor', 'Phrygian', 'dark modal tension', 'suspended dissonance'],
    melodic: ['haunting motifs', 'repeated cells', 'descending phrases', 'counter-lines with sparse timing'],
    instrumentation: ['sliding 808', 'dark piano', 'bells', 'strings', 'plucks', 'ambient synths'],
    texture: ['dark', 'cold', 'spacious', 'controlled distortion', 'deep ambience'],
    spatial: ['centered low end', 'wide atmosphere', 'large negative-space field']
  },
  'AFROBEAT': {
    root: 'AFROBEAT',
    rhythm: ['interlocking percussion', 'polyrhythm', 'cross-rhythm', 'syncopated sixteenth-note groove'],
    groove: ['cyclic dance pocket', 'call-and-response', 'humanized percussion', 'layered rhythmic cells'],
    bass: ['repeating groove bass', 'syncopated bass guitar', 'dance-oriented sub support', 'bass/percussion interlock'],
    arrangement: ['percussion-led intro', 'groove establishment', 'instrumental call-and-response', 'breakdown', 'layered final groove'],
    harmonic: ['major/minor modal mixture', 'pentatonic colors', 'dominant movement', 'repeating vamp harmony'],
    melodic: ['cyclic riffs', 'call-and-response', 'guitar/keyboard ostinatos', 'ornamental phrases'],
    instrumentation: ['electric guitar', 'keys', 'bass guitar', 'shakers', 'congas', 'djembe', 'kalimba', 'brass'],
    texture: ['organic', 'warm', 'rhythmic', 'bright', 'live-feeling'],
    spatial: ['wide percussion field', 'centered bass', 'open midrange', 'room/live ambience']
  }
};

const G = (
  family: string,
  harmonic: string[],
  melodic: string[],
  characteristicInstruments: string[],
  motifBehavior: string[],
  avoid: string[] = []
): GenreGrammar => ({ family, harmonic, melodic, characteristicInstruments, motifBehavior, avoid });

export const MELODIC_GENRE_GRAMMAR: Record<string, GenreGrammar> = {
  'Classical / Art Music': G('Classical / Art Music',['functional harmony','modal harmony','chromatic voice-leading','counterpoint'],['motivic development','phrase architecture','counterpoint','dynamic contour'],['piano','strings','woodwinds','brass','harp'],['development','variation','recapitulation'],['generic loop repetition']),
  'Blues': G('Blues',['dominant seventh harmony','blues scale','I-IV-V movement'],['bent-note phrasing','call-and-response','short expressive motifs'],['electric guitar','piano','organ','harmonica'],['response phrases','turnarounds'],['overly symmetrical pop phrasing']),
  'Jazz': G('Jazz',['extended chords','secondary dominants','modal harmony','chromatic substitutions'],['improvisational motifs','bebop-style passing motion','call-and-response','counterpoint'],['Rhodes','piano','upright bass','saxophone','trumpet'],['motif development','solo-like variation'],['static four-bar repetition']),
  'Soul / R&B': G('Soul / R&B',['7th/9th/11th/13th voicings','minor-major color','neo-soul chromatic movement'],['expressive syncopation','melisma-like instrumental phrasing','counter-melody','pocketed motifs'],['Rhodes','Wurlitzer','piano','guitar','strings'],['hook repetition','call-and-response','layered counter-lines'],['generic EDM chord stacks']),
  'Funk': G('Funk',['dominant harmony','minor pentatonic','modal vamps'],['syncopated riffs','short repeating cells','call-and-response'],['Clavinet','electric bass','organ','brass','guitar'],['interlocking riffs','one-bar/two-bar cells'],['overly legato phrasing']),
  'Pop': G('Pop',['clear tonal centers','diatonic progressions','accessible borrowed chords'],['singable hooks','simple motifs','ascending/descending contour'],['piano','synths','guitar','plucks'],['strong chorus motif','verse/chorus contrast'],['unresolved abstraction without purpose']),
  'Hip-Hop / Rap': G('Hip-Hop / Rap',['sample-derived harmony','minor/modal loops','soul/jazz extensions'],['short loops','chopped motifs','counter-melodies','minimal repetition'],['piano','Rhodes','samples','strings','synths'],['loop variation','sample-like repetition'],['overly busy melodic writing']),
  'Rock': G('Rock',['power-chord harmony','modal riffs','blues-derived harmony'],['riff-based motifs','guitar hooks','octave movement'],['electric guitar','bass guitar','piano','organ'],['riff repetition','dynamic lift'],['soft ambient phrasing without rhythmic purpose']),
  'Punk': G('Punk',['power chords','simple diatonic harmony'],['direct riffs','short aggressive motifs','fast repeated cells'],['electric guitar','bass','live drums'],['rapid repetition','abrupt transitions'],['excessive harmonic ornamentation']),
  'Metal': G('Metal',['chromatic harmony','Phrygian','harmonic minor','diminished tension'],['riff counterpoint','chromatic motifs','dramatic interval leaps'],['distorted guitar','bass','strings','synths'],['riff development','breakdown','pedal tones'],['soft tonal ambiguity']),
  'Country / Americana': G('Country / Americana',['I-IV-V','major/minor mixture','modal folk harmony'],['twang phrasing','story-like motifs','pedal tones'],['acoustic guitar','steel guitar','fiddle','piano'],['turnarounds','answer phrases'],['overly synthetic ornamentation']),
  'Folk / Roots': G('Folk / Roots',['modal harmony','drone harmony','simple diatonic movement'],['ornamental folk phrases','repeated motifs','call-and-response'],['acoustic guitar','fiddle','mandolin','flute'],['cyclic phrases','variation by ornament'],['overly quantized phrasing']),
  'Electronic / EDM': G('Electronic / EDM',['modal loops','minor tonal centers','synth-based extended harmony'],['arpeggios','sequenced motifs','filter-driven melodic development'],['synths','FM keys','pads','sequencers'],['build/drop contrast','loop mutation'],['organic-only phrasing']),
  'Reggae / Dub / Dancehall': G('Reggae / Dub / Dancehall',['minor/major vamp','dominant movement','modal grooves'],['offbeat skank motifs','dub echoes','short melodic cells'],['organ','guitar','bass','keys','brass'],['one-drop space','dub response'],['constant note density']),
  'African Music': G('African Music',['vamps','pentatonic harmony','modal mixture','repeating harmonic cycles'],['cyclic riffs','call-and-response','polyrhythmic melodies','ornamentation'],['guitar','keys','bass','balafon','kalimba','brass'],['interlocking motifs','cyclic development'],['flattening all rhythms into a straight grid']),
  'Latin / Caribbean': G('Latin / Caribbean',['montuno harmony','major/minor mixture','dominant motion','modal vamps'],['clave-aware motifs','call-and-response','syncopated melodic cells'],['piano','guitar','bass','brass','percussion'],['cyclic patterns','instrumental responses'],['ignoring the underlying clave/cycle']),
  'Middle East / Maghreb': G('Middle East / Maghreb',['maqam-informed modal color','microtonal tendency','drone/modal harmony'],['ornamental phrases','melodic modes','descending/ascending ornaments'],['oud','ney','violin','qanun-like plucks'],['ornament cycles','call-and-response'],['forcing Western functional harmony when inappropriate']),
  'South Asian': G('South Asian',['raga-informed modal organization','drone-based harmony','ornamental pitch movement'],['ornamentation','meend-like glides','raga motifs','improvisational development'],['sitar','tabla-like percussion','bansuri','harmonium','strings'],['motif exploration','drone-centered development'],['treating raga material as generic major/minor melody']),
  'East / Southeast Asian': G('East / Southeast Asian',['pentatonic harmony','modal cycles','drone/modal colors'],['ornamental pentatonic motifs','heterophonic variation','cyclic phrases'],['koto','shamisen','erhu','flutes','gongs'],['phrase variation','heterophony'],['generic Western chord progression dominating the material']),
  'Oceania / Pacific': G('Oceania / Pacific',['drone harmony','pentatonic/modal movement'],['cyclic melodic cells','communal call-and-response'],['percussion','flutes','strings','voice-like textures'],['cyclic repetition','group response'],['overly dense harmonic movement']),
  'Religious / Spiritual': G('Religious / Spiritual',['drone','modal harmony','consonant extended harmony'],['chant-like motifs','call-and-response','slow development'],['organ','choir-like textures','piano','strings'],['ritual repetition','crescendo'],['gratuitous rhythmic complexity']),
  'Cinematic / Soundtrack': G('Cinematic / Soundtrack',['modal harmony','ostinato harmony','chromatic tension','leitmotif harmony'],['leitmotifs','ostinati','long-form development','dramatic contour'],['orchestra','synths','piano','sound design'],['cue-like escalation','motif transformation'],['static loop without narrative arc']),
  'Experimental / Avant-Garde': G('Experimental / Avant-Garde',['atonal','microtonal','polychordal','unresolved harmony'],['fragmentation','nonlinear motifs','extended techniques','unpredictable contour'],['prepared piano','modular synth','processed instruments'],['controlled instability','structural mutation'],['accidental randomness without structural intent']),
  'Internet / Contemporary Microgenres': G('Internet / Contemporary Microgenres',['hybrid harmony','genre-crossing modal mixture','digital chord color'],['micro-motifs','rapid contrast','hyper-detailed ornamentation'],['hybrid synths','digital keys','sample textures'],['micro-variation','unexpected transitions'],['generic genre stereotype without the selected microgenre identity'])
};

export const getAudioDesignGrammar = (root: string, melodicGenre: string, subgenre = '') => {
  const rootGrammar = DRUM_ROOT_GRAMMAR[root] || DRUM_ROOT_GRAMMAR.TRAP;
  const genreGrammar = MELODIC_GENRE_GRAMMAR[melodicGenre] || MELODIC_GENRE_GRAMMAR['Hip-Hop / Rap'];
  return {
    version: AUDIO_DESIGN_GRAMMAR_VERSION,
    root: rootGrammar,
    genre: genreGrammar,
    subgenre,
    rule: 'Root grammar controls rhythmic identity. Melodic genre grammar controls harmonic and melodic vocabulary. Subgenre refines both without overriding either. Kaizen may alter micro-detail execution only.'
  };
};
