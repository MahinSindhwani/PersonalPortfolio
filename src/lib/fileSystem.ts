import { EXPERIENCE, type Job } from '../data/experience';
import { FAQ, FAQ_TITLE } from '../data/faq';
import { PROFILE } from '../data/profile';
import { NOTEBOOK, SHIPPED, type NotebookProject, type Project } from '../data/projects';
import { splitName } from './name';
import { NOTES_FILE } from './projectPath';
import { toSlug } from './slug';

export interface TextFile {
  kind: 'file';
  name: string;
  text: string;
}

export interface BinaryFile {
  kind: 'binary';
  name: string;
  hint: string;
}

export interface Folder {
  kind: 'folder';
  name: string;
  section?: { id: string; title: string };
  children: FileNode[];
}

export type FileNode = TextFile | BinaryFile | Folder;

export const USER = splitName(PROFILE.name.toLowerCase()).first;
export const HOME_DIRECTORY = `/home/${USER}`;

const STACK_SEPARATOR = ' · ';

function joinLines(lines: (string | undefined)[]): string {
  return lines.filter((line) => line !== undefined).join('\n');
}

function jobFile(job: Job): TextFile {
  const highlights = job.highlights?.map(({ lead, detail }) => `- ${lead} ${detail}`) ?? [];
  const text = joinLines([
    `# ${job.role}, ${job.organisation}`,
    job.period,
    job.summary,
    ...highlights,
    job.stack && `stack: ${job.stack.join(STACK_SEPARATOR)}`,
  ]);
  return { kind: 'file', name: `${toSlug(job.organisation.split(' ')[0])}.md`, text };
}

function projectFile(project: Project): TextFile {
  const text = joinLines([
    `# ${project.name}`,
    project.award,
    project.description,
    `stack: ${project.stack.join(STACK_SEPARATOR)}`,
    project.liveUrl && `live: ${project.liveUrl}`,
    project.githubUrl && `code: ${project.githubUrl}`,
  ]);
  return { kind: 'file', name: `${toSlug(project.name)}.md`, text };
}

function notebookFolder({ name, award, description, stack, notes }: NotebookProject): Folder {
  const text = joinLines([
    `# ${name}`,
    award,
    `status: ${notes.status}`,
    `stack: ${stack.join(STACK_SEPARATOR)}`,
    description,
    notes.text,
    ...notes.progress.map((step) => `- ${step.label}: ${step.text}`),
  ]);
  return { kind: 'folder', name: toSlug(name), children: [{ kind: 'file', name: NOTES_FILE, text }] };
}

function faqFile(): TextFile {
  const answers = FAQ.map(({ question, answer }, index) => `${index + 1}. ${question}\n   ${answer}`);
  return { kind: 'file', name: 'faq.md', text: [`# ${FAQ_TITLE}`, ...answers].join('\n') };
}

const HOME: Folder = {
  kind: 'folder',
  name: '~',
  children: [
    { kind: 'folder', name: 'work', section: { id: 'work', title: 'Work' }, children: EXPERIENCE.map(jobFile) },
    {
      kind: 'folder',
      name: 'projects',
      section: { id: 'projects', title: 'Projects' },
      children: SHIPPED.map(projectFile),
    },
    {
      kind: 'folder',
      name: 'notebook',
      section: { id: 'notebook', title: 'Notebook' },
      children: NOTEBOOK.map(notebookFolder),
    },
    faqFile(),
    { kind: 'binary', name: 'resume.pdf', hint: 'type resume to download it' },
  ],
};

/** Folder names below home. Home itself is an empty path. */
export type Path = string[];

export interface Location {
  path: Path;
  node: FileNode;
}

/** The part of an absolute path below home, or null for a relative path. */
function belowHome(target: string): string | null {
  for (const home of [HOME_DIRECTORY, '~']) {
    if (target === home || target.startsWith(`${home}/`)) return target.slice(home.length);
  }
  return target.startsWith('/') ? target : null;
}

function childOf(node: FileNode, name: string): FileNode | undefined {
  return node.kind === 'folder' ? node.children.find((child) => child.name === name) : undefined;
}

function applySegments(from: Path, target: string): Path {
  const absolute = belowHome(target);
  const path = absolute === null ? [...from] : [];
  for (const segment of (absolute ?? target).split('/')) {
    if (segment === '' || segment === '.') continue;
    if (segment === '..') path.pop();
    else path.push(segment);
  }
  return path;
}

export function locate(from: Path, target: string): Location | null {
  const path = applySegments(from, target);
  let node: FileNode | undefined = HOME;
  for (const name of path) {
    node = childOf(node, name);
    if (!node) return null;
  }
  return { path, node };
}

export function displayName(node: FileNode): string {
  return node.kind === 'folder' ? `${node.name}/` : node.name;
}

export function displayPath(path: Path): string {
  return ['~', ...path].join('/');
}
