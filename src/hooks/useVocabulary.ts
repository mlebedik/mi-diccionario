import { useCallback, useEffect, useState } from 'react';
import type { NewVocabWord, QuizStats, VocabWord } from '../types';
import { seedWords } from '../data/seedWords';
import { generateId, normalize } from '../utils/text';

const VOCAB_STORAGE_KEY = 'mi-diccionario:vocab';
const STATS_STORAGE_KEY = 'mi-diccionario:stats';

function loadVocab(): VocabWord[] {
  try {
    const raw = localStorage.getItem(VOCAB_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as VocabWord[];
  } catch {
    // Corrupt or inaccessible storage falls through to the seed list below.
  }
  return seedWords.map((w) => ({ ...w, id: generateId(), timesCorrect: 0, timesWrong: 0 }));
}

function loadStats(): QuizStats {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as QuizStats;
  } catch {
    // Ignore and fall back to a fresh stats object.
  }
  return { attempts: 0, correct: 0 };
}

/**
 * Owns the vocabulary list and quiz stats, persisting both to localStorage
 * so a learner's saved words and accuracy survive a page reload.
 */
export function useVocabulary() {
  const [vocab, setVocab] = useState<VocabWord[]>(loadVocab);
  const [stats, setStats] = useState<QuizStats>(loadStats);

  useEffect(() => {
    localStorage.setItem(VOCAB_STORAGE_KEY, JSON.stringify(vocab));
  }, [vocab]);

  useEffect(() => {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  }, [stats]);

  const addWord = useCallback((word: NewVocabWord) => {
    setVocab((prev) => [...prev, { ...word, id: generateId(), timesCorrect: 0, timesWrong: 0 }]);
  }, []);

  const removeWord = useCallback((id: string) => {
    setVocab((prev) => prev.filter((w) => w.id !== id));
  }, []);

  /** Merges lesson words that aren't already saved (matched by Spanish word + category). */
  const mergeNewWords = useCallback((words: NewVocabWord[]) => {
    setVocab((prev) => {
      const existingKeys = new Set(prev.map((w) => `${normalize(w.es)}|${w.category}`));
      const toAdd = words.filter((w) => !existingKeys.has(`${normalize(w.es)}|${w.category}`));
      if (toAdd.length === 0) return prev;
      return [...prev, ...toAdd.map((w) => ({ ...w, id: generateId(), timesCorrect: 0, timesWrong: 0 }))];
    });
  }, []);

  const recordAttempt = useCallback((id: string, wasCorrect: boolean) => {
    setStats((prev) => ({ attempts: prev.attempts + 1, correct: prev.correct + (wasCorrect ? 1 : 0) }));
    setVocab((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              timesCorrect: w.timesCorrect + (wasCorrect ? 1 : 0),
              timesWrong: w.timesWrong + (wasCorrect ? 0 : 1),
            }
          : w,
      ),
    );
  }, []);

  return { vocab, stats, addWord, removeWord, mergeNewWords, recordAttempt };
}
