import { track } from './analytics';

const CLICKABLE = 'a, button';
const MIDDLE_BUTTON = 1;

function labelOf(element: HTMLElement): string {
  const label = element.ariaLabel ?? element.innerText;
  // A project button also lists its stack on the lines after its name.
  return label.trim().split('\n')[0];
}

function placementOf(element: HTMLElement): string {
  const area = element.closest('section[id], nav, footer');
  return area?.id || area?.tagName.toLowerCase() || 'page';
}

function trackClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const element = event.target.closest<HTMLElement>(CLICKABLE);
  // Downloads have their own event.
  if (!element || element.hasAttribute('download')) return;
  track({
    name: 'button_clicked',
    properties: { label: labelOf(element), placement: placementOf(element), url: element.getAttribute('href') },
  });
}

function trackMiddleClick(event: MouseEvent) {
  if (event.button === MIDDLE_BUTTON) trackClick(event);
}

/** One listener for the whole page, so new buttons and links are counted without extra code. */
export function trackClicks() {
  // Captured on the way down, before a click can change what the button says.
  document.addEventListener('click', trackClick, { capture: true });
  document.addEventListener('auxclick', trackMiddleClick, { capture: true });
}
