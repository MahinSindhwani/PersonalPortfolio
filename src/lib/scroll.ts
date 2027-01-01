const TOP_ID = 'top';

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
}

function scrollToElement(element: HTMLElement) {
  element.scrollIntoView({ behavior: scrollBehavior() });
}

function moveFocusTo(element: HTMLElement) {
  if (!element.hasAttribute('tabindex')) element.setAttribute('tabindex', '-1');
  element.focus({ preventScroll: true });
}

export function goToElement(element: HTMLElement) {
  if (element.id === TOP_ID) scrollToTop();
  else scrollToElement(element);
  moveFocusTo(element);
}
