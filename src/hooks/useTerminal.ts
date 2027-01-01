import { useState } from 'react';
import { track } from '../analytics/posthog';
import { appendText, clearScreen, completeInput, INITIAL_STATE, submitInput } from '../lib/terminal';
import { runEffect } from '../lib/terminalEffects';

export function useTerminal() {
  const [state, setState] = useState(INITIAL_STATE);
  const [input, setInput] = useState('');
  // How many commands back the up arrow has gone. Zero is the line being typed.
  const [stepsBack, setStepsBack] = useState(0);

  function changeInput(value: string) {
    setInput(value);
    setStepsBack(0);
  }

  async function run(command: string) {
    const { state: next, effect, event } = submitInput(state, command);
    setState(next);
    changeInput('');
    if (event) track(...event);
    const message = effect && (await runEffect(effect));
    if (message) setState((current) => appendText(current, message));
  }

  function clear() {
    setState(clearScreen(state));
  }

  function complete() {
    const completed = completeInput(input, state.path);
    if (completed !== null) changeInput(completed);
  }

  function recall(direction: 'older' | 'newer') {
    const { history } = state;
    const steps = Math.min(history.length, Math.max(0, stepsBack + (direction === 'older' ? 1 : -1)));
    if (steps === stepsBack) return;
    setStepsBack(steps);
    setInput(steps === 0 ? '' : history[history.length - steps]);
  }

  return { state, input, changeInput, run, clear, complete, recall };
}
