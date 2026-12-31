import { useEffect, useRef, type FormEvent, type KeyboardEvent } from 'react';
import { useTerminal } from '../hooks/useTerminal';
import { displayPath, USER } from '../lib/fileSystem';
import { hasSelection } from '../lib/selection';
import { INITIAL_STATE, promptFor, type TerminalOutput } from '../lib/terminal';
import Msfetch from './Msfetch';
import TerminalHints from './TerminalHints';
import styles from './Terminal.module.css';

function renderOutput(output: TerminalOutput) {
  if (output.kind === 'msfetch') return <Msfetch />;
  if (output.kind === 'link') {
    return (
      <p className={styles.output}>
        <a href={output.href} target="_blank" rel="noreferrer">
          {output.text}
        </a>
      </p>
    );
  }
  return <p className={styles.output}>{output.text}</p>;
}

export default function Terminal() {
  const { state, input, changeInput, run, clear, complete, recall } = useTerminal();
  const { entries } = state;
  const prompt = promptFor(state);
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen || entries === INITIAL_STATE.entries) return;
    screen.scrollTop = screen.scrollHeight;
  }, [entries]);

  function submit(event: FormEvent) {
    event.preventDefault();
    run(input);
  }

  function runHint(command: string) {
    run(command);
    inputRef.current?.focus();
  }

  function focusInput() {
    // Focusing would drop text the visitor just selected to copy.
    if (!hasSelection()) inputRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.ctrlKey && event.key.toLowerCase() === 'l') clear();
    else if (event.key === 'Escape') event.currentTarget.blur();
    else if (event.key === 'Tab' && !event.shiftKey) complete();
    else if (event.key === 'ArrowUp') recall('older');
    else if (event.key === 'ArrowDown') recall('newer');
    else return;
    event.preventDefault();
  }

  return (
    <div className={styles.terminal}>
      <div className={styles.window} onClick={focusInput}>
        <div className={styles.bar}>{USER}@portfolio: {displayPath(state.path)}</div>
        <div ref={screenRef} className={styles.screen}>
          <div role="log" aria-label="Terminal output" className={styles.entries}>
            {entries.map((entry, index) => (
              <div key={index}>
                {entry.typed && (
                  <p className={styles.line}>
                    <span className={styles.prompt}>{entry.typed.prompt}</span>{' '}
                    <span className={styles.typed}>{entry.typed.input}</span>
                  </p>
                )}
                {entry.output && renderOutput(entry.output)}
              </div>
            ))}
          </div>
          <form className={styles.line} onSubmit={submit}>
            <span className={styles.prompt} aria-hidden="true">
              {prompt}
            </span>
            <input
              ref={inputRef}
              className={styles.input}
              value={input}
              onChange={(event) => changeInput(event.target.value)}
              onKeyDown={handleKeyDown}
              aria-label={`Terminal command, ${prompt}`}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
          </form>
        </div>
      </div>
      <TerminalHints onPick={runHint} />
    </div>
  );
}
