import { useState } from 'react';
import type { FormEvent } from 'react';
import { CATEGORIES, type NewVocabWord } from '../types';
import sharedStyles from '../styles/shared.module.css';
import styles from './AddWordForm.module.css';

interface AddWordFormProps {
  onAdd: (word: NewVocabWord) => void;
}

export function AddWordForm({ onAdd }: AddWordFormProps) {
  const [es, setEs] = useState('');
  const [en, setEn] = useState('');
  const [category, setCategory] = useState<NewVocabWord['category']>('restaurante');
  const [example, setExample] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedEs = es.trim();
    const trimmedEn = en.trim();
    if (!trimmedEs || !trimmedEn) return;

    onAdd({ es: trimmedEs, en: trimmedEn, category, example: example.trim() || undefined });
    setEs('');
    setEn('');
    setExample('');
  }

  return (
    <form className={styles.wrap} onSubmit={handleSubmit}>
      <div className={styles.title}>Añadir palabra nueva</div>
      <div className={styles.grid}>
        <input
          value={es}
          onChange={(e) => setEs(e.target.value)}
          placeholder="Español (ej. la cuenta)"
          aria-label="Palabra en español"
        />
        <input
          value={en}
          onChange={(e) => setEn(e.target.value)}
          placeholder="Inglés / significado (ej. the bill)"
          aria-label="Significado en inglés"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as NewVocabWord['category'])}
          aria-label="Categoría"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
        <input
          value={example}
          onChange={(e) => setExample(e.target.value)}
          placeholder="Frase de ejemplo (opcional)"
          aria-label="Frase de ejemplo"
        />
        <div className={styles.actions}>
          <button type="submit" className={sharedStyles.btnPrimary}>
            Guardar
          </button>
        </div>
      </div>
    </form>
  );
}
