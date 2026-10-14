export type MelodyNote = {
  semitone: number;
  beats: number;
  velocity?: number;
};

export type MelodySample = {
  id: string;
  genre: string;
  scale: number[];
  notes: MelodyNote[];
  waveform: OscillatorType;
  octave: number;
  description: string;
};

type DrumRoot = 'BOOM BAP' | 'TRAP' | 'DRILL' | 'AFROBEAT';

export type DrumSample = {
  id: string;
  root: DrumRoot;
  steps: Array<{ kick?: number; snare?: number; hat?: number; perc?: number }>;
  description: string;
};

const DRUM_SAMPLES: Record<DrumRoot, DrumSample[]> = {
  'BOOM BAP': [{ id:'boom-bap-break-01', root:'BOOM BAP', steps:[
    {kick:1},{hat:.65},{snare:.95},{hat:.75},{kick:.85},{hat:.65},{snare:.95},{hat:.75},
    {kick:.65},{hat:.65},{snare:.85},{hat:.75},{kick:.85},{hat:.65},{snare:.95},{hat:.8}
  ], description:'swung breakbeat pocket with kick/snare backbeat and ghost-like hat movement'}],
  'TRAP': [{ id:'trap-groove-01', root:'TRAP', steps:[
    {kick:1},{hat:.65},{hat:.5},{hat:.7},{kick:.9},{hat:.6},{snare:1},{hat:.7},
    {hat:.5},{kick:.85},{hat:.65},{hat:.8},{kick:.9},{hat:.55},{hat:.85},{hat:.65}
  ], description:'half-time trap groove with syncopated kick, snare anchor and rapid hat subdivisions'}],
  'DRILL': [{ id:'drill-groove-01', root:'DRILL', steps:[
    {kick:1},{hat:.6},{hat:.75},{snare:.95},{kick:.9},{hat:.65},{hat:.8},{hat:.55},
    {kick:.85},{hat:.7},{snare:1},{hat:.65},{kick:.8},{hat:.75},{hat:.85},{perc:.6}
  ], description:'syncopated drill groove with displaced kick, triplet-oriented hat accents and sparse percussion'}],
  'AFROBEAT': [{ id:'afrobeat-groove-01', root:'AFROBEAT', steps:[
    {kick:.9},{perc:.7},{hat:.6},{perc:.8},{snare:.65},{perc:.85},{hat:.65},{perc:.7},
    {kick:.8},{perc:.75},{hat:.7},{perc:.85},{snare:.6},{perc:.8},{hat:.65},{perc:.9}
  ], description:'interlocking Afrobeat percussion cycle with syncopated kick, shaker-like hats and layered percussion'}]
};

export function sampleDrums(root: DrumRoot, seed = 0): DrumSample {
  const bank = DRUM_SAMPLES[root];
  return bank[Math.abs(seed) % bank.length];
}

const GENRE_SAMPLES: Record<string, Omit<MelodySample, 'genre'>[]> = {
  'Classical / Art Music': [{ id:'classical-ostinato-01', scale:[0,2,4,5,7,9,11], notes:[{semitone:0,beats:1},{semitone:4,beats:1},{semitone:7,beats:2},{semitone:5,beats:1},{semitone:2,beats:1},{semitone:0,beats:2}], waveform:'triangle', octave:4, description:'ornamental modal ostinato' }],
  Blues: [{ id:'blues-turnaround-01', scale:[0,3,5,6,7,10], notes:[{semitone:0,beats:1},{semitone:3,beats:1},{semitone:5,beats:1},{semitone:6,beats:1},{semitone:7,beats:2},{semitone:5,beats:1},{semitone:3,beats:1}], waveform:'triangle', octave:4, description:'blue-note call-and-response phrase' }],
  Jazz: [{ id:'jazz-modal-01', scale:[0,2,3,5,7,9,10], notes:[{semitone:0,beats:.5},{semitone:3,beats:.5},{semitone:5,beats:1},{semitone:9,beats:1},{semitone:7,beats:.5},{semitone:5,beats:.5},{semitone:3,beats:1},{semitone:2,beats:1}], waveform:'sine', octave:4, description:'modal jazz motif with syncopated phrasing' }],
  'Soul / R&B': [{ id:'soul-rnb-01', scale:[0,2,3,5,7,9,10], notes:[{semitone:0,beats:1},{semitone:3,beats:1},{semitone:5,beats:.5},{semitone:7,beats:1.5},{semitone:9,beats:1},{semitone:7,beats:1},{semitone:3,beats:1}], waveform:'sine', octave:4, description:'neo-soul/R&B melodic cell' }],
  Funk: [{ id:'funk-01', scale:[0,2,4,7,9], notes:[{semitone:0,beats:.5},{semitone:0,beats:.5},{semitone:4,beats:1},{semitone:7,beats:.5},{semitone:9,beats:.5},{semitone:7,beats:1},{semitone:4,beats:1}], waveform:'square', octave:4, description:'syncopated pentatonic funk riff' }],
  Pop: [{ id:'pop-01', scale:[0,2,4,5,7,9,11], notes:[{semitone:0,beats:1},{semitone:2,beats:1},{semitone:4,beats:1},{semitone:7,beats:1},{semitone:9,beats:2},{semitone:7,beats:2}], waveform:'triangle', octave:4, description:'singable diatonic pop hook' }],
  'Hip-Hop / Rap': [{ id:'hiphop-01', scale:[0,3,5,7,10], notes:[{semitone:0,beats:1},{semitone:3,beats:.5},{semitone:5,beats:1.5},{semitone:7,beats:1},{semitone:5,beats:.5},{semitone:3,beats:.5},{semitone:0,beats:1}], waveform:'sine', octave:4, description:'short loop-oriented hip-hop motif' }],
  Rock: [{ id:'rock-01', scale:[0,2,3,5,7,9,10], notes:[{semitone:0,beats:1},{semitone:7,beats:1},{semitone:10,beats:1},{semitone:7,beats:1},{semitone:5,beats:2},{semitone:3,beats:2}], waveform:'sawtooth', octave:4, description:'modal guitar-like rock phrase' }],
  Punk: [{ id:'punk-01', scale:[0,3,5,7,10], notes:[{semitone:0,beats:.5},{semitone:0,beats:.5},{semitone:7,beats:1},{semitone:5,beats:1},{semitone:3,beats:1},{semitone:0,beats:1}], waveform:'sawtooth', octave:4, description:'short aggressive punk riff' }],
  Metal: [{ id:'metal-01', scale:[0,1,3,5,7,8,10], notes:[{semitone:0,beats:.5},{semitone:1,beats:.5},{semitone:3,beats:1},{semitone:7,beats:1},{semitone:8,beats:.5},{semitone:7,beats:.5},{semitone:3,beats:1},{semitone:1,beats:1}], waveform:'sawtooth', octave:3, description:'dark chromatic metal cell' }],
  'Country / Americana': [{ id:'country-01', scale:[0,2,4,7,9], notes:[{semitone:0,beats:1},{semitone:4,beats:1},{semitone:7,beats:1},{semitone:9,beats:1},{semitone:7,beats:1},{semitone:4,beats:1},{semitone:2,beats:2}], waveform:'triangle', octave:4, description:'major pentatonic country phrase' }],
  'Folk / Roots': [{ id:'folk-01', scale:[0,2,3,5,7,8,10], notes:[{semitone:0,beats:1},{semitone:2,beats:1},{semitone:3,beats:1},{semitone:5,beats:1},{semitone:7,beats:2},{semitone:5,beats:1},{semitone:3,beats:1}], waveform:'triangle', octave:4, description:'cyclic folk modal phrase' }],
  'Electronic / EDM': [{ id:'edm-01', scale:[0,2,3,5,7,9,10], notes:[{semitone:0,beats:.5},{semitone:3,beats:.5},{semitone:7,beats:1},{semitone:10,beats:1},{semitone:7,beats:1},{semitone:5,beats:1},{semitone:3,beats:1},{semitone:0,beats:1}], waveform:'sawtooth', octave:4, description:'arpeggiated electronic motif' }],
  'Reggae / Dub / Dancehall': [{ id:'reggae-01', scale:[0,2,3,5,7,9,10], notes:[{semitone:3,beats:1},{semitone:0,beats:1},{semitone:7,beats:1},{semitone:5,beats:1},{semitone:3,beats:1},{semitone:0,beats:2}], waveform:'sine', octave:4, description:'offbeat reggae/dub melodic cell' }],
  'African Music': [{ id:'african-01', scale:[0,2,4,7,9], notes:[{semitone:0,beats:.5},{semitone:4,beats:.5},{semitone:7,beats:1},{semitone:9,beats:1},{semitone:7,beats:.5},{semitone:4,beats:.5},{semitone:2,beats:1},{semitone:0,beats:1}], waveform:'triangle', octave:4, description:'cyclic African pentatonic call-and-response' }],
  'Latin / Caribbean': [{ id:'latin-01', scale:[0,2,4,5,7,9,10], notes:[{semitone:0,beats:1},{semitone:4,beats:.5},{semitone:5,beats:.5},{semitone:7,beats:1},{semitone:9,beats:1},{semitone:7,beats:1},{semitone:5,beats:1}], waveform:'triangle', octave:4, description:'syncopated Latin/Caribbean melodic cell' }],
  'Middle East / Maghreb': [{ id:'maghreb-01', scale:[0,1,4,5,7,8,11], notes:[{semitone:0,beats:1},{semitone:1,beats:.5},{semitone:4,beats:1.5},{semitone:5,beats:1},{semitone:8,beats:1},{semitone:7,beats:.5},{semitone:5,beats:.5},{semitone:4,beats:1}], waveform:'sine', octave:4, description:'ornamental modal phrase with semitone tension' }],
  'South Asian': [{ id:'south-asian-01', scale:[0,1,3,5,7,8,10], notes:[{semitone:0,beats:1},{semitone:1,beats:.5},{semitone:3,beats:.5},{semitone:5,beats:1},{semitone:7,beats:1},{semitone:8,beats:.5},{semitone:7,beats:.5},{semitone:3,beats:1}], waveform:'sine', octave:4, description:'ornamental raga-inspired phrase' }],
  'East / Southeast Asian': [{ id:'east-asian-01', scale:[0,2,4,7,9], notes:[{semitone:0,beats:1},{semitone:2,beats:1},{semitone:4,beats:1},{semitone:7,beats:2},{semitone:9,beats:1},{semitone:7,beats:1},{semitone:4,beats:1}], waveform:'sine', octave:4, description:'open pentatonic phrase' }],
  'Oceania / Pacific': [{ id:'pacific-01', scale:[0,2,4,7,9], notes:[{semitone:0,beats:1},{semitone:4,beats:1},{semitone:7,beats:2},{semitone:9,beats:1},{semitone:7,beats:1},{semitone:4,beats:2}], waveform:'triangle', octave:4, description:'cyclic open pentatonic phrase' }],
  'Religious / Spiritual': [{ id:'spiritual-01', scale:[0,2,3,5,7,9,10], notes:[{semitone:0,beats:2},{semitone:3,beats:1},{semitone:5,beats:1},{semitone:7,beats:2},{semitone:5,beats:1},{semitone:3,beats:1}], waveform:'sine', octave:4, description:'slow devotional modal motif' }],
  'Cinematic / Soundtrack': [{ id:'cinematic-01', scale:[0,2,3,5,7,8,10], notes:[{semitone:0,beats:2},{semitone:3,beats:1},{semitone:7,beats:2},{semitone:8,beats:1},{semitone:10,beats:2},{semitone:7,beats:2}], waveform:'sawtooth', octave:4, description:'wide cinematic minor motif' }],
  'Experimental / Avant-Garde': [{ id:'experimental-01', scale:[0,1,2,6,7,9,11], notes:[{semitone:0,beats:.5},{semitone:1,beats:.5},{semitone:6,beats:1},{semitone:11,beats:.5},{semitone:9,beats:.5},{semitone:7,beats:1},{semitone:2,beats:1}], waveform:'triangle', octave:4, description:'asymmetric chromatic experimental cell' }],
  'Internet / Contemporary Microgenres': [{ id:'internet-01', scale:[0,2,3,5,7,10], notes:[{semitone:0,beats:.5},{semitone:7,beats:.5},{semitone:10,beats:1},{semitone:5,beats:.5},{semitone:3,beats:.5},{semitone:0,beats:1}], waveform:'sine', octave:4, description:'compact digital-era loop motif' }]
};

const FALLBACK_SAMPLE = GENRE_SAMPLES['Pop'][0];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) h = Math.imul(h ^ input.charCodeAt(i), 16777619);
  return h >>> 0;
}

function pick<T>(items: T[], seed: number): T {
  return items[seed % items.length];
}

export function sampleMelody(genre: string, subgenre: string, keySemitone = 0): MelodySample {
  const candidates = GENRE_SAMPLES[genre] || [FALLBACK_SAMPLE];
  const selected = pick(candidates, hashString(genre + '|' + subgenre));
  return {
    ...selected,
    genre,
    notes: selected.notes.map(note => ({ ...note, semitone: note.semitone + keySemitone }))
  };
}

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function scheduleTone(ctx: OfflineAudioContext, destination: AudioNode, time: number, duration: number, frequency: number, waveform: OscillatorType, gainValue: number, pan = 0) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = ctx.createStereoPanner();
  osc.type = waveform;
  osc.frequency.setValueAtTime(frequency, time);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), time + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.025, duration * 0.88));
  panner.pan.setValueAtTime(pan, time);
  osc.connect(gain);
  gain.connect(panner);
  panner.connect(destination);
  osc.start(time);
  osc.stop(time + duration + 0.03);
}

function scheduleKick(ctx: OfflineAudioContext, destination: AudioNode, time: number, strength = 1) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(125, time);
  osc.frequency.exponentialRampToValueAtTime(48, time + 0.12);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.65 * strength, time + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);
  osc.connect(gain); gain.connect(destination);
  osc.start(time); osc.stop(time + 0.2);
}

function scheduleSnare(ctx: OfflineAudioContext, destination: AudioNode, time: number, strength = 1) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.12), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  filter.type = 'highpass'; filter.frequency.value = 1500;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.34 * strength, time + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
  source.buffer = buffer; source.connect(filter); filter.connect(gain); gain.connect(destination);
  source.start(time);
}

function scheduleHat(ctx: OfflineAudioContext, destination: AudioNode, time: number, strength = 1) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.035), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  filter.type = 'highpass'; filter.frequency.value = 5500;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.11 * strength, time + 0.001);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);
  source.buffer = buffer; source.connect(filter); filter.connect(gain); gain.connect(destination);
  source.start(time);
}

function schedulePercussion(ctx: OfflineAudioContext, destination: AudioNode, time: number, frequency: number, strength = 1) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.12 * strength, time + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
  osc.connect(gain); gain.connect(destination);
  osc.start(time); osc.stop(time + 0.06);
}

function scheduleDrums(ctx: OfflineAudioContext, destination: AudioNode, root: DrumRoot, barStart: number, beat: number, beatDuration: number) {
  const t = barStart + beat * beatDuration;
  if (root === 'BOOM BAP') {
    if (beat === 0 || beat === 2) scheduleKick(ctx, destination, t, beat === 0 ? 1 : .85);
    if (beat === 1 || beat === 3) scheduleSnare(ctx, destination, t, .95);
    if (beat === .5 || beat === 1.5 || beat === 2.5 || beat === 3.5) scheduleHat(ctx, destination, t, .8);
    if (beat === 1.75 || beat === 3.75) schedulePercussion(ctx, destination, t, 1200, .7);
  } else if (root === 'TRAP') {
    if ([0, 1.75, 2.5].includes(beat)) scheduleKick(ctx, destination, t, 1);
    if (beat === 2) scheduleSnare(ctx, destination, t, 1);
    if (Number.isInteger(beat * 2)) scheduleHat(ctx, destination, t, beat % 1 === 0 ? .7 : .5);
    if ([1.5, 3.5].includes(beat)) scheduleHat(ctx, destination, t, .9);
  } else if (root === 'DRILL') {
    if ([0, 1.5, 2.75].includes(beat)) scheduleKick(ctx, destination, t, 1);
    if (beat === 2) scheduleSnare(ctx, destination, t, 1);
    if (Number.isInteger(beat * 2)) scheduleHat(ctx, destination, t, .65);
    if ([0.75, 1.75, 2.75, 3.75].includes(beat)) scheduleHat(ctx, destination, t, .85);
    if ([1.5, 3.5].includes(beat)) schedulePercussion(ctx, destination, t, 900, .55);
  } else {
    if ([0, 2.5].includes(beat)) scheduleKick(ctx, destination, t, .95);
    if ([1, 3].includes(beat)) scheduleSnare(ctx, destination, t, .65);
    if (Number.isInteger(beat * 2)) scheduleHat(ctx, destination, t, .65);
    if ([0.75, 1.75, 2.75, 3.75].includes(beat)) schedulePercussion(ctx, destination, t, 950, .75);
    if ([1.5, 3.5].includes(beat)) schedulePercussion(ctx, destination, t, 720, .65);
  }
}

function audioBufferToWav(buffer: AudioBuffer): Blob {
  const channels = buffer.numberOfChannels;
  const frames = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = channels * bytesPerSample;
  const arrayBuffer = new ArrayBuffer(44 + frames * blockAlign);
  const view = new DataView(arrayBuffer);
  const writeString = (offset: number, value: string) => { for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i)); };
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + frames * blockAlign, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, frames * blockAlign, true);
  let offset = 44;
  const channelData = Array.from({length:channels}, (_, channel) => buffer.getChannelData(channel));
  for (let i = 0; i < frames; i++) {
    for (let channel = 0; channel < channels; channel++) {
      const sample = Math.max(-1, Math.min(1, channelData[channel][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([arrayBuffer], {type:'audio/wav'});
}

export async function renderSampledInstrumental(options: {
  genre: string;
  subgenre: string;
  root: DrumRoot;
  bpm: number;
  durationSeconds: number;
  keySemitone?: number;
}): Promise<{ blob: Blob; sample: MelodySample; drumSample: DrumSample; durationSeconds: number }> {
  const durationSeconds = Math.max(120, Math.min(180, options.durationSeconds));
  const bpm = Math.max(60, Math.min(220, options.bpm));
  const sample = sampleMelody(options.genre, options.subgenre, options.keySemitone || 0);
  const drumSample = sampleDrums(options.root, hashString(options.root + '|' + options.genre + '|' + options.subgenre));
  const sampleRate = 44100;
  const ctx = new OfflineAudioContext(2, Math.ceil(sampleRate * durationSeconds), sampleRate);
  const master = ctx.createGain();
  const melodyBus = ctx.createGain();
  const drumBus = ctx.createGain();
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 12000;
  master.gain.value = .72;
  melodyBus.gain.value = .28;
  drumBus.gain.value = .82;
  melodyBus.connect(master);
  drumBus.connect(master);
  master.connect(lowpass);
  lowpass.connect(ctx.destination);

  const beatDuration = 60 / bpm;
  const barDuration = beatDuration * 4;
  const bars = Math.ceil(durationSeconds / barDuration);

  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * barDuration;
    for (const note of sample.notes) {
      const start = barStart + (note as any)._offset || barStart;
      const noteStart = barStart + (sample.notes.slice(0, sample.notes.indexOf(note)).reduce((sum, n) => sum + n.beats, 0) % 4) * beatDuration;
      const noteDuration = Math.max(.08, note.beats * beatDuration * .92);
      const midi = 60 + sample.octave - 4 + note.semitone;
      const pan = ((bar % 4) - 1.5) * .08;
      if (noteStart < durationSeconds) scheduleTone(ctx, melodyBus, noteStart, Math.min(noteDuration, durationSeconds-noteStart), midiToHz(midi), sample.waveform, (note.velocity || .8) * .55, pan);
    }
    // The drum source is a sampled drum pattern from the selected primary Drum Root.
    // Both melodic and percussion samples are quantized to the same common BPM.
    const subdivisions = drumSample.steps.length;
    const stepDuration = barDuration / subdivisions;
    drumSample.steps.forEach((step, index) => {
      const t = barStart + index * stepDuration;
      if (step.kick) scheduleKick(ctx, drumBus, t, step.kick);
      if (step.snare) scheduleSnare(ctx, drumBus, t, step.snare);
      if (step.hat) scheduleHat(ctx, drumBus, t, step.hat);
      if (step.perc) schedulePercussion(ctx, drumBus, t, options.root === 'AFROBEAT' ? 950 : 1100, step.perc);
    });
  }

  const rendered = await ctx.startRendering();
  const blob = audioBufferToWav(rendered);
  return { blob, sample, drumSample, durationSeconds };
}

function rootIsDense(root: DrumRoot): boolean {
  return root === 'TRAP' || root === 'DRILL' || root === 'AFROBEAT' || root === 'BOOM BAP';
}
