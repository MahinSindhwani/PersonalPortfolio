import { TERMINAL_HINTS } from '../data/terminal';
import text from '../styles/text.module.css';
import styles from './TerminalHints.module.css';

export default function TerminalHints({ onPick }: { onPick: (command: string) => void }) {
  return (
    <div className={styles.hints}>
      <div className={`${styles.commands} ${text.onField}`}>
        <span>try</span>
        {TERMINAL_HINTS.map((command) => (
          <button key={command} type="button" className={styles.hint} onClick={() => onPick(command)}>
            {command}
          </button>
        ))}
      </div>
      <span className={text.onField}>Esc leaves the terminal</span>
    </div>
  );
}
