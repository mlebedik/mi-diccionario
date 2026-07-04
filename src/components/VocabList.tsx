import type { VocabWord } from '../types';
import { VocabCard } from './VocabCard';
import styles from './VocabCard.module.css';

interface VocabListProps {
  words: VocabWord[];
  onDelete: (id: string) => void;
}

export function VocabList({ words, onDelete }: VocabListProps) {
  if (words.length === 0) {
    return (
      <div className={styles.empty}>
        Todavía no hay palabras en esta categoría. Añade la primera arriba.
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {[...words].reverse().map((word) => (
        <VocabCard key={word.id} word={word} onDelete={onDelete} />
      ))}
    </div>
  );
}
