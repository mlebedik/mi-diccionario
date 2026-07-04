import styles from '../App.module.css';

export type ViewTab = 'dict' | 'quiz';

interface TabsProps {
  active: ViewTab;
  onChange: (tab: ViewTab) => void;
}

const TAB_LABELS: Record<ViewTab, string> = {
  dict: 'Diccionario',
  quiz: 'Practicar',
};

export function Tabs({ active, onChange }: TabsProps) {
  return (
    <nav className={styles.tabs} role="tablist" aria-label="Vista">
      {(Object.keys(TAB_LABELS) as ViewTab[]).map((tab) => (
        <button
          key={tab}
          role="tab"
          aria-selected={active === tab}
          className={active === tab ? styles.tabActive : styles.tab}
          onClick={() => onChange(tab)}
        >
          {TAB_LABELS[tab]}
        </button>
      ))}
    </nav>
  );
}
