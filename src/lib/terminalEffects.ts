import { track } from './analytics';
import { copyText } from './clipboard';
import { downloadFile, openInNewTab } from './navigation';
import { goToElement } from './scroll';
import type { TerminalEffect } from './terminal';

/** Resolves to a line for the terminal to print, or null when there is nothing to add. */
export async function runEffect(effect: TerminalEffect): Promise<string | null> {
  if (effect.kind === 'copy') return (await copyText(effect.text)) ? 'copied to clipboard' : null;
  if (effect.kind === 'open') openInNewTab(effect.url);
  if (effect.kind === 'download') {
    downloadFile(effect.url);
    track({ name: 'resume_downloaded', properties: { source: 'terminal' } });
  }
  if (effect.kind === 'scroll') {
    const section = document.getElementById(effect.sectionId);
    if (section) goToElement(section);
  }
  return null;
}
