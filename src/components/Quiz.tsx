import { useEffect, useRef, useState } from 'react';
import type { QuizStats, VocabWord } from '../types';
import { gradeAnswer, type MatchResult } from '../utils/text';
import sharedStyles from '../styles/shared.module.css';
import styles from './Quiz.module.css';

interface QuizProps {
  vocab: VocabWord[];
  stats: QuizStats;
  onAnswer: (id: string, wasCorrect: boolean) => void;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function Quiz({ vocab, stats, onAnswer }: QuizProps) {
  const [pool, setPool] = useState<VocabWord[]>([]);
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // (Re)shuffle whenever the underlying vocab set changes size meaningfully,
  // e.g. new words merged in from a lesson, or the very first mount.
  useEffect(() => {
    setPool(shuffle(vocab));
    setIndex(0);
    setAnswered(false);
    setResult(null);
    setInputValue('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vocab.length]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [index]);

  if (vocab.length === 0) {
    return (
      <div className={styles.empty}>
        Añade algunas palabras en la pestaña &ldquo;Diccionario&rdquo; antes de practicar.
      </div>
    );
  }

  const current = pool[index] ?? vocab[0];

  function handleCheck() {
    if (answered) return;
    const graded = gradeAnswer(inputValue, current.es);
    setResult(graded);
    setAnswered(true);
    onAnswer(current.id, graded !== 'incorrect');
  }

  function handleNext() {
    let nextIndex = index + 1;
    let nextPool = pool;
    if (nextIndex >= pool.length) {
      nextPool = shuffle(vocab);
      nextIndex = 0;
      setPool(nextPool);
    }
    setIndex(nextIndex);
    setAnswered(false);
    setResult(null);
    setInputValue('');
  }

  const feedbackClass =
    result === 'exact' ? styles.correct : result === 'close' ? styles.close : styles.wrong;

  const feedbackText =
    result === 'exact'
      ? `¡Correcto! → ${current.es}`
      : result === 'close'
        ? `Muy cerca — la respuesta completa es: ${current.es}`
        : result === 'incorrect'
          ? `La respuesta correcta es: ${current.es}`
          : '';

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.label}>Traduce al español</div>
        <div className={styles.en}>{current.en}</div>
        <span className={styles.badge}>{current.category}</span>

        <div className={styles.inputRow}>
          <input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
            placeholder="Escribe la respuesta en español..."
            disabled={answered}
            aria-label="Tu respuesta en español"
          />
          <button className={sharedStyles.btnPrimary} onClick={handleCheck} disabled={answered}>
            Comprobar
          </button>
        </div>

        {result && <div className={`${styles.feedback} ${feedbackClass}`}>{feedbackText}</div>}

        <div className={styles.actions}>
          {!answered ? (
            <button className={sharedStyles.btnGhost} onClick={handleNext}>
              Saltar
            </button>
          ) : (
            <button className={sharedStyles.btnPrimary} onClick={handleNext}>
              Siguiente →
            </button>
          )}
        </div>

        <div className={styles.score}>
          Sesión: {stats.correct}/{stats.attempts} correctas en total
        </div>
      </div>
    </div>
  );
}
