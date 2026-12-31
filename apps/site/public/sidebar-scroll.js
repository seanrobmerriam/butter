// Keeps the docs sidebar's scroll position between pages.
//
// Every sidebar link is a full page load, so the Lotus theme draws a fresh sidebar scrolled to the
// top each time. This saves the sidebar's scroll position in sessionStorage as you leave a page
// and puts it back on the next one. When nothing is saved yet (a fresh visit, a shared link), or
// the current page's link would be out of sight (you came from search or the page footer), it
// scrolls the current page's link into view instead.
//
// Loaded on every page as a module script from theme.config.json's `head`. It is a plain file in
// public/, so the browser runs exactly what `sidebar-scroll.test.mjs` tests.

/** Only the desktop sidebar; the mobile menu's copies sit in the header, outside `main`. */
export const SIDEBAR_SELECTOR = 'main [data-sidebar-scroll-area]';
export const STORAGE_PREFIX = 'butterui:sidebar-scroll:';

/** Space kept above or below the current link when it has to be scrolled into view. */
const MARGIN = 16;

/**
 * Names the sidebar by the links it lists, so a section with other links (Docs vs. Components)
 * never borrows another section's position.
 *
 * @param {{ querySelectorAll(selector: string): ArrayLike<{ getAttribute(name: string): string | null }> }} area
 */
export function sidebarKey(area) {
  const hrefs = Array.from(area.querySelectorAll('a[href]'), (link) => link.getAttribute('href') ?? '');
  let hash = 5381;
  for (const char of hrefs.join('\n')) hash = ((hash * 33) ^ char.charCodeAt(0)) >>> 0;
  return `${STORAGE_PREFIX}${hash.toString(36)}`;
}

/**
 * Where the sidebar should be scrolled to, or `null` to leave it as it is.
 *
 * @param {object} options
 * @param {number | null} options.saved The position saved on the last page, if any.
 * @param {{ top: number, bottom: number } | null} options.active The current page's link,
 *   measured from the top of the sidebar's content, if the sidebar lists the page.
 * @param {number} options.viewport The sidebar's visible height.
 * @param {number} options.max The furthest the sidebar can scroll.
 */
export function targetScrollTop({ saved, active, viewport, max }) {
  const clamp = (value) => Math.round(Math.min(Math.max(value, 0), Math.max(max, 0)));

  if (saved === null) {
    if (!active) return null;
    // A fresh visit: show the current link in the middle of the sidebar, if it isn't already
    // in sight at the top.
    if (active.bottom + MARGIN <= viewport) return null;
    return clamp(active.top - (viewport - (active.bottom - active.top)) / 2);
  }

  let top = clamp(saved);
  if (active) {
    if (active.top - MARGIN < top) top = clamp(active.top - MARGIN);
    else if (active.bottom + MARGIN > top + viewport) top = clamp(active.bottom + MARGIN - viewport);
  }
  return top;
}

/** @param {Storage | undefined} storage @param {string} key */
function read(storage, key) {
  try {
    const value = storage?.getItem(key);
    if (value === null || value === undefined) return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  } catch {
    return null; // Storage can be turned off; the sidebar then just starts at the top.
  }
}

/** @param {Storage | undefined} storage @param {string} key @param {number} value */
function write(storage, key, value) {
  try {
    storage?.setItem(key, String(Math.round(value)));
  } catch {
    // Full or turned off: nothing to keep.
  }
}

/**
 * Scrolls one sidebar to its saved place (or to the current link), then saves its place whenever
 * a link in it is clicked or the page is left.
 *
 * @param {HTMLElement} area The sidebar's scrolling element.
 * @param {Storage | undefined} storage
 * @param {Pick<Window, 'addEventListener'>} win
 */
export function keepSidebarScroll(area, storage, win) {
  const key = sidebarKey(area);
  const current = area.querySelector('[aria-current="page"]');
  let active = null;
  if (current) {
    const areaTop = area.getBoundingClientRect().top;
    const rect = current.getBoundingClientRect();
    active = {
      top: rect.top - areaTop + area.scrollTop,
      bottom: rect.bottom - areaTop + area.scrollTop,
    };
  }

  const top = targetScrollTop({
    saved: read(storage, key),
    active,
    viewport: area.clientHeight,
    max: area.scrollHeight - area.clientHeight,
  });
  if (top !== null && top !== area.scrollTop) area.scrollTop = top;

  const save = () => write(storage, key, area.scrollTop);
  area.addEventListener('click', (event) => {
    if (event.target?.closest?.('a[href]')) save();
  });
  win.addEventListener('pagehide', save);
}

function sessionStore() {
  try {
    return window.sessionStorage;
  } catch {
    return undefined;
  }
}

if (typeof document !== 'undefined') {
  for (const area of document.querySelectorAll(SIDEBAR_SELECTOR)) {
    if (area instanceof HTMLElement) keepSidebarScroll(area, sessionStore(), window);
  }
}
