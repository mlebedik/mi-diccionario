import type { VocabWord } from '../types';
import styles from './VocabCard.module.css';

interface VocabCardProps {
  word: VocabWord;
  onDelete: (id: string) => void;
}

export function VocabCard({ word, onDelete }: VocabCardProps) {
  return (
    <div className={styles.card} data-category={word.category}>
      <div className={styles.es}>{word.es}</div>
      <div className={styles.en}>{word.en}</div>
      {word.example && <div className={styles.example}>&ldquo;{word.example}&rdquo;</div>}
      <div className={styles.foot}>
        <span className={styles.category}>{word.category}</span>
        <button className={styles.delete} onClick={() => onDelete(word.id)}>
          eliminar
        </button>
      </div>
    </div>
  );
}
