/** Turn on to launch the new site for everyone, then delete `src/legacy/` and this file. */
const NEW_SITE_IS_LIVE = false;

/** Visitors get the old site until launch. Adding `?preview` to the address opens the new one. */
export function showsNewSite(): boolean {
  return NEW_SITE_IS_LIVE || new URLSearchParams(window.location.search).has('preview');
}
