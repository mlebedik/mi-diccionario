import { CATEGORIES, type Category } from '../types';
import styles from './FilterChips.module.css';

export type CategoryFilter = Category | 'todos';

interface FilterChipsProps {
  active: CategoryFilter;
  onChange: (filter: CategoryFilter) => void;
}

const FILTERS: CategoryFilter[] = ['todos', ...CATEGORIES];

export function FilterChips({ active, onChange }: FilterChipsProps) {
  return (
    <div className={styles.filters}>
      {FILTERS.map((filter) => (
        <span
          key={filter}
          className={`${active === filter ? styles.chipActive : styles.chip} ${styles[filter]}`}
          onClick={() => onChange(filter)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onChange(filter)}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </span>
      ))}
    </div>
  );
}
