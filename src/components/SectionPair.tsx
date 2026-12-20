import type { ReactNode } from 'react';
import styles from './SectionPair.module.css';

interface SectionPairProps {
  children: ReactNode;
}

export default function SectionPair({ children }: SectionPairProps) {
  return <div className={styles.pair}>{children}</div>;
}
