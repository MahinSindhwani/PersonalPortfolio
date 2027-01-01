import type { ReactNode } from 'react';
import text from '../styles/text.module.css';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={`${styles.title} ${text.onField}`}>
        {title}
      </h2>
      {children}
    </section>
  );
}
