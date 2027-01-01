import type { NotebookProject, Project } from '../data/projects';
import { toSlug } from './slug';

export const NOTES_FILE = 'notes.md';

export function isNotebookProject(project: Project): project is NotebookProject {
  return 'notes' in project;
}

export function projectPath(project: Project): string {
  const slug = toSlug(project.name);
  return isNotebookProject(project) ? `~/notebook/${slug}/${NOTES_FILE}` : `~/projects/${slug}`;
}
