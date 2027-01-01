import { CONSOLE_GREETING, CONSOLE_HINT, CONSOLE_SOURCE } from '../data/consoleMessage';
import { LOGO_ROWS } from './msfetch';
import { detectPlatform } from './platform';

function logoLines(): string[] {
  const rows = LOGO_ROWS.map(({ leftBracket, letters, rightBracket }) => `  ${leftBracket}${letters}${rightBracket}`);
  const width = Math.max(...rows.map((row) => row.length)) + 2;
  // Equal widths, so the background behind the logo is a clean block.
  return ['', ...rows, ''].map((row) => row.padEnd(width));
}

function logoStyle(): string {
  const tokens = getComputedStyle(document.documentElement);
  const token = (name: string) => tokens.getPropertyValue(name).trim();
  return `color: ${token('--text-strong')}; background: ${token('--bg-page')}; font-family: monospace; font-weight: bold`;
}

/** The text keeps the console's own colour, which suits both light and dark dev tools. */
export function printConsoleMessage() {
  const lines = [CONSOLE_GREETING, CONSOLE_SOURCE];
  // Phones have no terminal to try it in.
  if (detectPlatform() !== 'mobile') lines.push(CONSOLE_HINT);
  console.log(`%c${logoLines().join('\n')}%c\n\n${lines.join('\n')}`, logoStyle(), '');
}
