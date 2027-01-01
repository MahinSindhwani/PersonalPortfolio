import { useRef } from 'react';
import { useAsciiField } from '../hooks/useAsciiField';
import styles from './AsciiField.module.css';

export default function AsciiField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useAsciiField(canvasRef);
  return <canvas ref={canvasRef} className={styles.field} aria-hidden="true" />;
}
