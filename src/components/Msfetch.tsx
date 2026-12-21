import { FETCH_FACTS, LOGO_ROWS } from '../lib/msfetch';
import styles from './Msfetch.module.css';

export default function Msfetch() {
  return (
    <div className={styles.fetch}>
      <pre className={styles.logo} role="img" aria-label="[ms] logo">
        {LOGO_ROWS.map((row, index) => (
          <span key={index} className={styles.logoRow}>
            <span className={styles.bracket}>{row.leftBracket}</span>
            {row.letters}
            <span className={styles.bracket}>{row.rightBracket}</span>
          </span>
        ))}
      </pre>
      <div className={styles.info}>
        <dl className={styles.facts}>
          {FETCH_FACTS.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt className={styles.label}>{fact.label}:</dt>
              <dd className={styles.value}>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.palette} aria-hidden="true" />
      </div>
    </div>
  );
}
