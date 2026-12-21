import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { PROFILE } from '../data/profile';
import { splitName } from '../lib/name';
import { completeCommand, runCommand, STARTUP_ENTRIES, type TerminalEntry, type TerminalOutput } from '../lib/terminal';
import Msfetch from './Msfetch';
import styles from './Terminal.module.css';

const PROMPT = '$';
const USER = splitName(PROFILE.name.toLowerCase()).first;

function renderOutput(output: TerminalOutput) {
  if (output.kind === 'msfetch') return <Msfetch />;
  return <p className={styles.output}>{output.text}</p>;
}

export default function Terminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>(STARTUP_ENTRIES);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen || entries === STARTUP_ENTRIES) return;
    screen.scrollTop = screen.scrollHeight;
  }, [entries]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const result = runCommand(input);
    setEntries((current) => (result.kind === 'replace' ? result.entries : [...current, result.entry]));
    setInput('');
  }

  function completeOnTab(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Tab' || event.shiftKey) return;
    event.preventDefault();
    const completed = completeCommand(input);
    if (completed !== null) setInput(completed);
  }

  function leaveOnEscape(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') event.currentTarget.blur();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    completeOnTab(event);
    leaveOnEscape(event);
  }

  return (
    <div className={styles.window} onClick={() => inputRef.current?.focus()}>
      <div className={styles.bar}>{USER}@portfolio: ~</div>
      <div ref={screenRef} className={styles.screen}>
        {entries.map((entry, index) => (
          <div key={index}>
            {entry.command !== null && (
              <p className={styles.line}>
                <span className={styles.prompt}>{PROMPT}</span> {entry.command}
              </p>
            )}
            {entry.output && renderOutput(entry.output)}
          </div>
        ))}
        <form className={styles.line} onSubmit={submit}>
          <span className={styles.prompt} aria-hidden="true">
            {PROMPT}
          </span>
          <input
            ref={inputRef}
            className={styles.input}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Terminal command"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}
