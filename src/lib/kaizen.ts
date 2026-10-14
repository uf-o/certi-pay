export type KaizenDimension =
  | 'rhythm'
  | 'melody'
  | 'texture'
  | 'arrangement'
  | 'geometry'
  | 'material'
  | 'composition'
  | 'fidelity';

export type KaizenProfile = {
  version: 1;
  scope: string;
  baseGrammarVersion: string;
  samples: number;
  weights: Partial<Record<KaizenDimension, number>>;
  averages: Partial<Record<KaizenDimension, number>>;
  observations: Partial<Record<KaizenDimension, number>>;
  updatedAt?: string;
};

export const KAIZEN_LEARNING_RATE = 0.12;

const clamp = (value: number, min = -1, max = 1) => Math.max(min, Math.min(max, value));

export const emptyKaizenProfile = (scope: string, baseGrammarVersion: string): KaizenProfile => ({
  version: 1,
  scope,
  baseGrammarVersion,
  samples: 0,
  weights: {},
  averages: {},
  observations: {},
});

export const learnKaizen = (
  profile: KaizenProfile,
  ratings: Partial<Record<KaizenDimension, number>>,
  baseGrammarVersion: string,
): KaizenProfile => {
  const next: KaizenProfile = {
    ...profile,
    version: 1,
    baseGrammarVersion,
    weights: { ...(profile.weights || {}) },
    averages: { ...(profile.averages || {}) },
    observations: { ...(profile.observations || {}) },
    samples: (profile.samples || 0) + 1,
    updatedAt: new Date().toISOString(),
  };

  Object.entries(ratings).forEach(([key, raw]) => {
    const rating = Math.max(1, Math.min(5, Number(raw)));
    const dimension = key as KaizenDimension;
    const previousWeight = Number(next.weights[dimension] || 0);
    const previousAverage = Number(next.averages[dimension] || 3);
    const previousCount = Number(next.observations[dimension] || 0);

    // Online learning update: positive feedback reinforces the component;
    // negative feedback weakens it. The immutable grammar itself is never changed.
    const normalizedError = (rating - 3) / 2;
    next.weights[dimension] = clamp(previousWeight + KAIZEN_LEARNING_RATE * normalizedError);
    next.averages[dimension] =
      (previousAverage * previousCount + rating) / (previousCount + 1);
    next.observations[dimension] = previousCount + 1;
  });

  return next;
};

const adjustment = (weight: number | undefined, positive: string, negative: string): string => {
  const value = Number(weight || 0);
  if (value >= 0.18) return positive;
  if (value <= -0.18) return negative;
  return '';
};

export const buildKaizenGuidance = (
  profile: KaizenProfile | null | undefined,
  domain: 'audio' | 'visual',
): string => {
  if (!profile || !profile.samples) {
    return 'No learned adjustment yet. Preserve the base grammar exactly and establish a clean baseline for future Kaizen learning.';
  }

  const lines = domain === 'audio'
    ? [
        adjustment(profile.weights.rhythm, 'Increase rhythmic micro-detail, pocket, velocity variation and purposeful drum/bass interaction.', 'Simplify rhythmic detail, reduce clutter and reinforce the selected drum-root identity.'),
        adjustment(profile.weights.melody, 'Increase melodic specificity, harmonic color, motif development and counter-melody detail.', 'Reduce melodic density and prioritize a clearer, more memorable central motif.'),
        adjustment(profile.weights.texture, 'Increase controlled textural depth, spatial contrast and refined sonic micro-detail.', 'Clean the texture, reduce processing density and keep the selected spatial character controlled.'),
        adjustment(profile.weights.arrangement, 'Increase sectional contrast, transitions, development and a stronger final return.', 'Simplify the arrangement, strengthen continuity and avoid unnecessary sectional changes.'),
      ]
    : [
        adjustment(profile.weights.geometry, 'Increase geometric precision, proportion control and construction coherence.', 'Simplify geometry and reinforce the established silhouette and proportional logic.'),
        adjustment(profile.weights.material, 'Increase material specificity, believable surface behavior and integrated functional detailing.', 'Reduce material complexity and keep surfaces faithful to the established material grammar.'),
        adjustment(profile.weights.composition, 'Increase visual hierarchy, presentation clarity and focal-point precision.', 'Simplify composition and strengthen the primary asset silhouette and visual hierarchy.'),
        adjustment(profile.weights.fidelity, 'Increase strict adherence to the selected taxonomy rule and established design grammar.', 'Reduce deviations and enforce the base taxonomy rule more strictly.'),
      ];

  const active = lines.filter(Boolean);
  return active.length
    ? `Learned from ${profile.samples} Kaizen observation(s). Apply only these micro-adjustments without changing taxonomy, category, root style, or base design/sound grammar:\n- ${active.join('\n- ')}`
    : `Learned from ${profile.samples} Kaizen observation(s). No strong directional adjustment yet; preserve the base grammar exactly.`;
};

export const kaizenBaseVersion = (domain: 'audio' | 'visual') =>
  domain === 'audio' ? 'AUDIO-GRAMMAR-v1' : 'BEYOND-2126-GRAMMAR-v1';
