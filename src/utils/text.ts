/**
 * Normalizes a string for lenient comparison: strips accents, lowercases,
 * and collapses whitespace. Lets learners get credit for "cerveza" even if
 * they typed "Cerveza " or missed an accent elsewhere in the phrase.
 */
export function normalize(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

const LEADING_ARTICLE = /^(el|la|los|las|un|una)\s+/;

/** Strips a leading Spanish article so "la cuenta" and "cuenta" both match. */
export function stripArticle(input: string): string {
  return input.replace(LEADING_ARTICLE, '');
}

export type MatchResult = 'exact' | 'close' | 'incorrect';

/**
 * Grades a quiz answer against the correct Spanish word/phrase.
 * - "exact": matches after normalizing accents/case, with or without the article
 * - "close": the correct answer contains what the user typed (partial credit)
 * - "incorrect": anything else
 */
export function gradeAnswer(userInput: string, correctAnswer: string): MatchResult {
  const userNorm = normalize(userInput);
  const correctNorm = normalize(correctAnswer);

  if (userNorm.length === 0) return 'incorrect';

  if (userNorm === correctNorm || stripArticle(userNorm) === stripArticle(correctNorm)) {
    return 'exact';
  }

  if (userNorm.length > 2 && correctNorm.includes(userNorm)) {
    return 'close';
  }

  return 'incorrect';
}

export function generateId(): string {
  return `w_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
