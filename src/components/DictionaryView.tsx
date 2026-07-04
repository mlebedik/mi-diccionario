import { useMemo, useState } from 'react';
import type { NewVocabWord, VocabWord } from '../types';
import { AddWordForm } from './AddWordForm';
import { FilterChips, type CategoryFilter } from './FilterChips';
import { VocabList } from './VocabList';

interface DictionaryViewProps {
  vocab: VocabWord[];
  onAdd: (word: NewVocabWord) => void;
  onDelete: (id: string) => void;
}

export function DictionaryView({ vocab, onAdd, onDelete }: DictionaryViewProps) {
  const [filter, setFilter] = useState<CategoryFilter>('todos');

  const visibleWords = useMemo(
    () => (filter === 'todos' ? vocab : vocab.filter((w) => w.category === filter)),
    [vocab, filter],
  );

  return (
    <div>
      <AddWordForm onAdd={onAdd} />
      <FilterChips active={filter} onChange={setFilter} />
      <VocabList words={visibleWords} onDelete={onDelete} />
    </div>
  );
}
