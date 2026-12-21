import type { ReactNode } from 'react';
import styles from './FieldVeil.module.css';

interface FieldVeilProps {
  children: ReactNode;
}

export default function FieldVeil({ children }: FieldVeilProps) {
  return <div className={styles.veil}>{children}</div>;
}
