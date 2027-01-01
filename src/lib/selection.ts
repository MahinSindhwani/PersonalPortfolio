export function hasSelection(): boolean {
  return window.getSelection()?.isCollapsed === false;
}
