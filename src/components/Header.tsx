import type { QuizStats } from '../types';
import styles from '../App.module.css';

interface HeaderProps {
  wordCount: number;
  stats: QuizStats;
}

export function Header({ wordCount, stats }: HeaderProps) {
  const accuracyLabel =
    stats.attempts === 0
      ? 'Sin práctica todavía'
      : `${Math.round((stats.correct / stats.attempts) * 100)}% de aciertos (${stats.attempts} intentos)`;

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        Mi <em>Diccionario</em>
      </h1>
      <div className={styles.stats}>
        <b>{wordCount}</b> palabras guardadas
        <br />
        <span>{accuracyLabel}</span>
      </div>
    </header>
  );
}
