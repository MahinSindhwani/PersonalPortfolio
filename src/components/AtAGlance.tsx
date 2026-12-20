import { AT_A_GLANCE } from '../data/atAGlance';
import styles from './AtAGlance.module.css';

export default function AtAGlance() {
  return (
    <dl className={styles.list} aria-label="At a glance">
      {AT_A_GLANCE.map((group) => (
        <div key={group.title} className={styles.row}>
          <dt className={styles.label}>{group.title}</dt>
          <dd className={styles.value}>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
