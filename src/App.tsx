import { useState } from 'react';
import { Header } from './components/Header';
import { Tabs, type ViewTab } from './components/Tabs';
import { DictionaryView } from './components/DictionaryView';
import { Quiz } from './components/Quiz';
import { useVocabulary } from './hooks/useVocabulary';
import styles from './App.module.css';

export function App() {
  const [tab, setTab] = useState<ViewTab>('dict');
  const { vocab, stats, addWord, removeWord, recordAttempt } = useVocabulary();

  return (
    <div className={styles.root}>
      <Header wordCount={vocab.length} stats={stats} />
      <Tabs active={tab} onChange={setTab} />
      <div className={styles.panel}>
        {tab === 'dict' ? (
          <DictionaryView vocab={vocab} onAdd={addWord} onDelete={removeWord} />
        ) : (
          <Quiz vocab={vocab} stats={stats} onAnswer={recordAttempt} />
        )}
      </div>
    </div>
  );
}
