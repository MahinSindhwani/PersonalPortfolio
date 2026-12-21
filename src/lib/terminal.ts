export type TerminalOutput = { kind: 'text'; text: string } | { kind: 'msfetch' };

export interface TerminalEntry {
  command: string | null;
  output: TerminalOutput | null;
}

export type CommandResult =
  | { kind: 'append'; entry: TerminalEntry }
  | { kind: 'replace'; entries: TerminalEntry[] };

const COMMANDS = ['clear', 'help', 'msfetch'];

const GREETING = 'Type help and press Enter.';
const HELP = ['msfetch      show the summary', 'clear        clear the screen', 'more commands are coming'].join('\n');

const FETCH_ENTRY: TerminalEntry = { command: null, output: { kind: 'msfetch' } };

export const STARTUP_ENTRIES: TerminalEntry[] = [FETCH_ENTRY, { command: null, output: { kind: 'text', text: GREETING } }];

function textEntry(command: string, text: string): TerminalEntry {
  return { command, output: { kind: 'text', text } };
}

export function runCommand(input: string): CommandResult {
  const command = input.trim();
  if (command === 'clear') return { kind: 'replace', entries: [] };
  if (command === 'msfetch') return { kind: 'replace', entries: [FETCH_ENTRY] };
  if (command === '') return { kind: 'append', entry: { command: input, output: null } };
  if (command === 'help') return { kind: 'append', entry: textEntry(input, HELP) };
  return { kind: 'append', entry: textEntry(input, `command not found: ${command}`) };
}

function sharedPrefix(words: string[]): string {
  let prefix = words[0];
  for (const word of words) {
    while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

export function completeCommand(input: string): string | null {
  const typed = input.trim();
  if (typed === '') return null;
  const matches = COMMANDS.filter((name) => name.startsWith(typed));
  if (matches.length === 0) return null;
  const completed = sharedPrefix(matches);
  return completed === typed ? null : completed;
}
