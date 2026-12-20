import { Fragment } from 'react';
import { STACK } from '../data/stack';
import Section from './Section';
import styles from './Stack.module.css';

export default function Stack() {
  return (
    <Section id="stack" title="Stack">
      <div className={styles.list}>
        {STACK.map((group) => (
          <Fragment key={group.label}>
            <span className={styles.label}>{group.label}</span>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item.name} className={item.primary ? styles.primary : undefined}>
                  {item.name}
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
      </div>
    </Section>
  );
}
