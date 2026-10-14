export type QuestionCategory =
  | 'career_start'
  | 'what_they_love'
  | 'daily_routine'
  | 'struggles'
  | 'inspiration_sources'
  | 'three_favorite_artists'
  | 'certified_knowledge'
  | 'monetization_impact'
  | 'instagram_handle';

export interface QuestionDefinition {
  id: QuestionCategory;
  order: number;
  categoryLabel: string;
  categoryLabelEn: string;
  variationsFr: string[];
  variationsEn: string[];
  placeholderFr: string;
  placeholderEn: string;
  hintFr?: string;
  hintEn?: string;
  type: 'text' | 'textarea';
  required: boolean;
}

export interface InterviewAnswer {
  questionId: QuestionCategory;
  questionLabel: string;
  answer: string;
}

export interface InterviewComment {
  id: string;
  authorName: string;
  authorRole?: string;
  text: string;
  createdAt: string;
}

export interface CreativeInterview {
  id: string;
  creatorName: string;
  creativeRole: string; // e.g. "Sound Designer & Compositeur", "Concept Artist 3D", "Directrice Artistique"
  creativeField: 'audio' | 'visual_3d' | 'game_design' | 'direction_artistique' | 'fashion' | 'other';
  country: string;
  city?: string;
  avatarSeed: string; // for consistent aesthetic initials or badge
  instagram: string; // e.g. "@alex_sounds"
  createdAt: string;
  readTimeMinutes: number;
  featuredQuote: string;
  answers: InterviewAnswer[];
  likesCount: number;
  comments: InterviewComment[];
  verified: boolean;
}
