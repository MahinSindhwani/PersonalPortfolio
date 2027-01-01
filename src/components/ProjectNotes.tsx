import type { NotebookProject } from '../data/projects';
import styles from './ProjectNotes.module.css';

export default function ProjectNotes({ project }: { project: NotebookProject }) {
  const { status, text, progress } = project.notes;

  return (
    <div className={styles.notes}>
      <p className={styles.title}># {project.name}</p>
      <div className={styles.facts}>
        <span className={styles.status}>
          <span className={styles.label}>status:</span> {status}
        </span>
        <span>
          <span className={styles.label}>stack:</span> {project.stack.join(', ')}
        </span>
      </div>
      <p className={styles.text}>{text}</p>
      <dl className={styles.progress}>
        {progress.map((step) => (
          <div key={step.text} className={styles.step}>
            <dt className={styles.label}>{step.label}</dt>
            <dd className={styles.text}>{step.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
