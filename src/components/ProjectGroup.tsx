import type { ReactNode } from 'react';
import styles from './ProjectGroup.module.css';

interface ProjectGroupProps {
  id: string;
  title: string;
  children: ReactNode;
}

export default function ProjectGroup({ id, title, children }: ProjectGroupProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className={styles.title}>
        {title}
      </h3>
      <ul className={styles.list}>{children}</ul>
    </section>
  );
}
