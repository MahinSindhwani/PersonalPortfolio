import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { detectPlatform } from '../lib/platform';
import text from '../styles/text.module.css';
import Terminal from './Terminal';
import styles from './Hero.module.css';

const ROLE_SEPARATOR = ' · ';

export default function Hero() {
  const [isDesktop] = useState(() => detectPlatform() !== 'mobile');

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.text}>
        <h1 id="hero-title" className={`${styles.title} ${text.onField}`}>
          {PROFILE.name}
        </h1>
        <p className={`${styles.role} ${text.onField}`}>
          {PROFILE.role}
          {ROLE_SEPARATOR}
          <span className={styles.region}>{PROFILE.region}</span>
        </p>
        <p className={`${styles.intro} ${text.onField}`}>{PROFILE.intro}</p>
      </div>
      {isDesktop && (
        <div className={styles.terminal}>
          <Terminal />
        </div>
      )}
    </section>
  );
}
