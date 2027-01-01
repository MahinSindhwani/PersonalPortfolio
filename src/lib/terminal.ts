import { FAQ, FAQ_TITLE } from '../data/faq';
import { PROFILE } from '../data/profile';
import {
  GREETING,
  NAME_QUESTION,
  nameReply,
  RECRUITER_NO,
  RECRUITER_QUESTION,
  RECRUITER_YES,
  SUDO_REPLY,
} from '../data/terminal';
import type { AnalyticsEvent } from './analyticsEvents';
import { CONTACT_COMMANDS, type ContactCommand } from './contactCommands';
import {
  displayName,
  displayPath,
  HOME_DIRECTORY,
  locate,
  type FileNode,
  type Folder,
  type Path,
} from './fileSystem';
import { describeVisitor, readName, type Visitor } from './visitor';

export type TerminalOutput =
  | { kind: 'text'; text: string }
  | { kind: 'link'; text: string; href: string }
  | { kind: 'msfetch' };

export interface TerminalEntry {
  /** The prompt and what was typed after it, or null for output that no command asked for. */
  typed: { prompt: string; input: string } | null;
  output: TerminalOutput | null;
}

/** Something the page has to do, which the terminal can only ask for. */
export type TerminalEffect =
  | { kind: 'copy'; text: string }
  | { kind: 'open'; url: string }
  | { kind: 'download'; url: string }
  | { kind: 'scroll'; sectionId: string };

type Question =
  | { kind: 'scroll'; sectionId: string; title: string }
  | { kind: 'recruiter' }
  | { kind: 'name' };

export interface TerminalState {
  entries: TerminalEntry[];
  path: Path;
  question: Question | null;
  visitor: Visitor;
  history: string[];
}

export interface TerminalStep {
  state: TerminalState;
  effect?: TerminalEffect;
  event?: AnalyticsEvent;
}

interface Reply {
  output?: TerminalOutput;
  effect?: TerminalEffect;
  event?: AnalyticsEvent;
  /** Replaces the whole screen, command line included. */
  screen?: TerminalEntry[];
  changes?: Partial<Pick<TerminalState, 'path' | 'question' | 'visitor'>>;
}

type CommandHandler = (args: string[], state: TerminalState) => Reply;


const HELP = [
  'ls           list files',
  'cd <folder>  open a folder',
  'cat <file>   read a file',
  'pwd          show where you are',
  'echo <text>  say it back',
  'whoami       guess who you are',
  'email        copy my email address',
  'github       open my GitHub',
  'linkedin     open my LinkedIn',
  'resume       download my resume',
  'msfetch      show the summary',
  'clear        clear the screen',
  '',
  'Tab completes, up arrow recalls',
  'Ctrl+L clears the screen',
].join('\n');

const FETCH_ENTRY: TerminalEntry = { typed: null, output: { kind: 'msfetch' } };

export const INITIAL_STATE: TerminalState = {
  entries: [FETCH_ENTRY, { typed: null, output: { kind: 'text', text: GREETING } }],
  path: [],
  question: null,
  visitor: { isRecruiter: null, name: null },
  history: [],
};

function say(text: string): Reply {
  return { output: { kind: 'text', text } };
}

// Flags change nothing here, but typing ls -la out of habit should still work.
function withoutFlags(args: string[]): string[] {
  return args.filter((arg) => !arg.startsWith('-'));
}

function listing(folder: Folder): string {
  return folder.children.map(displayName).sort().join('  ');
}

function scrollQuestion({ section }: Folder): Question | null {
  return section ? { kind: 'scroll', sectionId: section.id, title: section.title } : null;
}

function ls(args: string[], state: TerminalState): Reply {
  const [target = '.'] = withoutFlags(args);
  const node = locate(state.path, target)?.node;
  if (!node) return say(`ls: ${target}: No such file or directory`);
  if (node.kind !== 'folder') return say(node.name);
  return { ...say(listing(node)), changes: { question: scrollQuestion(node) } };
}

function cd([target = '~']: string[], state: TerminalState): Reply {
  const location = locate(state.path, target);
  if (!location) return say(`cd: ${target}: No such file or directory`);
  if (location.node.kind !== 'folder') return say(`cd: ${target}: Not a directory`);
  return { changes: { path: location.path } };
}

function readFile(node: FileNode | undefined, target: string): string {
  if (!node) return `cat: ${target}: No such file or directory`;
  if (node.kind === 'folder') return `cat: ${target}: Is a directory`;
  if (node.kind === 'binary') return `cat: ${target}: not a text file, ${node.hint}`;
  return node.text;
}

function cat(args: string[], state: TerminalState): Reply {
  const targets = withoutFlags(args);
  if (targets.length === 0) return say('cat: which file? Try ls');
  return say(targets.map((target) => readFile(locate(state.path, target)?.node, target)).join('\n'));
}

function echo(args: string[]): Reply {
  return say(args.join(' '));
}

function faq([choice]: string[]): Reply {
  if (choice === undefined) {
    const questions = FAQ.map(({ question }, index) => `${index + 1}. ${question}`);
    return say([FAQ_TITLE, ...questions, 'Type faq and a number for the answer.'].join('\n'));
  }
  const entry = /^\d+$/.test(choice) ? FAQ[Number(choice) - 1] : undefined;
  if (!entry) return say(`faq: ${choice}: pick a number from 1 to ${FAQ.length}`);
  return say(`${entry.question}\n${entry.answer}`);
}

function contactEffect(command: ContactCommand): TerminalEffect {
  if (command.download) return { kind: 'download', url: command.href };
  if (command.href.startsWith('mailto:')) return { kind: 'copy', text: command.value };
  return { kind: 'open', url: command.href };
}

function contactHandler(command: ContactCommand): CommandHandler {
  return () => ({
    output: { kind: 'link', text: command.value, href: command.href },
    effect: contactEffect(command),
  });
}

function visitorQuestion({ isRecruiter, name }: Visitor): Question | null {
  if (isRecruiter === null) return { kind: 'recruiter' };
  return name === null ? { kind: 'name' } : null;
}

function whoami(_args: string[], { visitor }: TerminalState): Reply {
  return { ...say(describeVisitor(visitor, new Date())), changes: { question: visitorQuestion(visitor) } };
}

const HANDLERS = new Map<string, CommandHandler>([
  ['ls', ls],
  ['cd', cd],
  ['cat', cat],
  ['pwd', (_args, state) => say([HOME_DIRECTORY, ...state.path].join('/'))],
  ['echo', echo],
  ['whoami', whoami],
  ['sudo', () => say(SUDO_REPLY)],
  ['faq', faq],
  ['help', () => say(HELP)],
  ['msfetch', () => ({ screen: [FETCH_ENTRY] })],
  ['clear', () => ({ screen: [] })],
  ...CONTACT_COMMANDS.map((command): [string, CommandHandler] => [command.id, contactHandler(command)]),
]);

// Left for people to find, so Tab does not give them away.
const HIDDEN_COMMANDS = ['faq', 'sudo'];
const FOLDER_COMMANDS = ['cd'];
const FILE_COMMANDS = ['ls', 'cat', ...FOLDER_COMMANDS];

export function promptFor({ question, path }: TerminalState): string {
  if (question?.kind === 'scroll') return `scroll to ${question.title}? [Y/n]`;
  if (question?.kind === 'recruiter') return `${RECRUITER_QUESTION} [y/n]`;
  if (question?.kind === 'name') return NAME_QUESTION;
  return `${displayPath(path)} $`;
}

/** Splits at spaces, keeping quoted text together and dropping its quotes. */
function splitWords(input: string): string[] {
  const words = input.match(/"[^"]*"|'[^']*'|\S+/g) ?? [];
  return words.map((word) => word.replace(/^(["'])(.*)\1$/, '$2'));
}

function runCommand(input: string, state: TerminalState): Reply {
  const [name, ...args] = splitWords(input);
  if (name === undefined) return {};
  const handler = HANDLERS.get(name);
  if (!handler) return say(`command not found: ${name}`);
  return { ...handler(args, state), event: { name: 'terminal_command', properties: { command: name } } };
}

function answerName(input: string, visitor: Visitor): Reply | null {
  const [firstWord] = splitWords(input);
  if (firstWord !== undefined && HANDLERS.has(firstWord)) return null;
  const name = readName(input);
  const changes = { visitor: { ...visitor, name } };
  if (name === '') return { changes };
  return { ...say(nameReply(name)), changes, event: { name: 'name_given', properties: { visitor_name: name } } };
}

function answerRecruiter(isRecruiter: boolean, visitor: Visitor): Reply {
  const changes = { visitor: { ...visitor, isRecruiter }, question: visitorQuestion({ ...visitor, isRecruiter }) };
  const event: AnalyticsEvent = { name: 'recruiter_answered', properties: { is_recruiter: isRecruiter } };
  if (!isRecruiter) return { ...say(RECRUITER_NO), changes, event };
  return { ...say(RECRUITER_YES), effect: { kind: 'download', url: PROFILE.resumePath }, changes, event };
}

/** Null when the input is not an answer, so it runs as a command instead. */
function answerQuestion(question: Question, input: string, visitor: Visitor): Reply | null {
  if (question.kind === 'name') return answerName(input, visitor);
  const answer = input.trim().toLowerCase();
  const yes = answer === 'y' || answer === 'yes';
  const no = answer === 'n' || answer === 'no';
  const skipped = answer === '';
  if (question.kind === 'scroll') {
    if (yes || skipped) return { effect: { kind: 'scroll', sectionId: question.sectionId } };
    return no ? {} : null;
  }
  if (yes || no) return answerRecruiter(yes, visitor);
  return skipped ? {} : null;
}

function remember(history: string[], input: string): string[] {
  const command = input.trim();
  return command === '' || command === history.at(-1) ? history : [...history, command];
}

export function submitInput(state: TerminalState, input: string): TerminalStep {
  const answer = state.question && answerQuestion(state.question, input, state.visitor);
  const reply = answer ?? runCommand(input, state);
  const entry: TerminalEntry = { typed: { prompt: promptFor(state), input }, output: reply.output ?? null };
  return {
    state: {
      ...state,
      question: null,
      ...reply.changes,
      entries: reply.screen ?? [...state.entries, entry],
      history: answer ? state.history : remember(state.history, input),
    },
    effect: reply.effect,
    event: reply.event,
  };
}

export function clearScreen(state: TerminalState): TerminalState {
  return { ...state, entries: [] };
}

export function appendText(state: TerminalState, text: string): TerminalState {
  return { ...state, entries: [...state.entries, { typed: null, output: { kind: 'text', text } }] };
}

function sharedPrefix(words: string[]): string {
  let prefix = words[0];
  for (const word of words) {
    while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

function completeFrom(typed: string, options: string[]): string | null {
  const matches = options.filter((option) => option.startsWith(typed));
  if (matches.length === 0) return null;
  const completed = sharedPrefix(matches);
  return completed === typed ? null : completed;
}

function completePath(typed: string, command: string, path: Path): string | null {
  const nameStart = typed.lastIndexOf('/') + 1;
  const parent = typed.slice(0, nameStart);
  const folder = locate(path, parent || '.')?.node;
  if (folder?.kind !== 'folder') return null;
  const children = FOLDER_COMMANDS.includes(command)
    ? folder.children.filter((child) => child.kind === 'folder')
    : folder.children;
  const completed = completeFrom(typed.slice(nameStart), children.map(displayName));
  return completed && parent + completed;
}

export function completeInput(input: string, path: Path): string | null {
  const typed = input.trimStart();
  if (typed === '') return null;
  const lastSpace = typed.lastIndexOf(' ');
  if (lastSpace < 0) {
    return completeFrom(
      typed,
      [...HANDLERS.keys()].filter((name) => !HIDDEN_COMMANDS.includes(name)),
    );
  }
  const command = typed.split(' ')[0];
  if (!FILE_COMMANDS.includes(command)) return null;
  const completed = completePath(typed.slice(lastSpace + 1), command, path);
  return completed && typed.slice(0, lastSpace + 1) + completed;
}
