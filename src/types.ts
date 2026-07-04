export type Category = 'restaurante' | 'alojamiento' | 'social' | 'general';

export const CATEGORIES: Category[] = ['restaurante', 'alojamiento', 'social', 'general'];

export interface VocabWord {
  id: string;
  es: string;
  en: string;
  category: Category;
  example?: string;
  timesCorrect: number;
  timesWrong: number;
}

export interface QuizStats {
  attempts: number;
  correct: number;
}

export type NewVocabWord = Omit<VocabWord, 'id' | 'timesCorrect' | 'timesWrong'>;
