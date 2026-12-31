// Tests for public/sidebar-scroll.js, which keeps the docs sidebar's scroll position between pages.
// Run with `pnpm --filter site test` (Node's own test runner, no browser needed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keepSidebarScroll, sidebarKey, targetScrollTop, STORAGE_PREFIX } from '../public/sidebar-scroll.js';

const ITEM = 36; // Height of one sidebar link.

/** A sidebar with `count` links, `viewport` pixels tall, with link `current` marked as this page. */
function fakeSidebar({ count = 80, viewport = 600, current = null, hrefs } = {}) {
  const listeners = {};
  const area = {
    scrollTop: 0,
    clientHeight: viewport,
    scrollHeight: count * ITEM,
    links: Array.from({ length: count }, (_, i) => {
      const index = i;
      return {
        getAttribute: (name) => (name === 'href' ? (hrefs?.[i] ?? `/docs/components/c${i}/`) : null),
        getBoundingClientRect: () => ({ top: 100 + index * ITEM - area.scrollTop, bottom: 100 + (index + 1) * ITEM - area.scrollTop }),
        closest: (selector) => (selector === 'a[href]' ? area.links[index] : null),
      };
    }),
    querySelectorAll: (selector) => (selector === 'a[href]' ? area.links : []),
    querySelector: (selector) => (selector === '[aria-current="page"]' && current !== null ? area.links[current] : null),
    getBoundingClientRect: () => ({ top: 100, bottom: 100 + viewport }),
    addEventListener: (type, fn) => { listeners[type] = fn; },
    click: (index) => listeners.click?.({ target: area.links[index] }),
  };
  return area;
}

function fakeWindow() {
  const listeners = {};
  return {
    addEventListener: (type, fn) => { listeners[type] = fn; },
    leave: () => listeners.pagehide?.(),
  };
}

function fakeStorage(entries = {}) {
  const map = new Map(Object.entries(entries));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)); },
    map,
  };
}

test('a sidebar link click saves the scroll position, and the next page puts it back', () => {
  const storage = fakeStorage();

  // Page one: scrolled halfway down, then a link is clicked.
  const first = fakeSidebar({ current: 2 });
  keepSidebarScroll(first, storage, fakeWindow());
  first.scrollTop = 1200;
  first.click(40);

  // Page two: a fresh sidebar starts at 0, and the clicked link (40) is the current page.
  const second = fakeSidebar({ current: 40 });
  keepSidebarScroll(second, storage, fakeWindow());
  assert.equal(second.scrollTop, 1200);
});

test('leaving the page any other way saves the position too', () => {
  const storage = fakeStorage();
  const first = fakeSidebar({ current: 2 });
  const win = fakeWindow();
  keepSidebarScroll(first, storage, win);
  first.scrollTop = 900;
  win.leave();

  const second = fakeSidebar({ current: 30 });
  keepSidebarScroll(second, storage, fakeWindow());
  assert.equal(second.scrollTop, 900);
});

test('on a fresh visit the current page link is scrolled into the middle of the sidebar', () => {
  const area = fakeSidebar({ current: 60, viewport: 600 });
  keepSidebarScroll(area, fakeStorage(), fakeWindow());
  // Link 60 spans 2160 to 2196; centred in 600 pixels that is 2160 - (600 - 36) / 2 = 1878.
  assert.equal(area.scrollTop, 1878);
});

test('on a fresh visit a current link already in sight stays put', () => {
  const area = fakeSidebar({ current: 3 });
  keepSidebarScroll(area, fakeStorage(), fakeWindow());
  assert.equal(area.scrollTop, 0);
});

test('a saved position that hides the current link moves just enough to show it', () => {
  const area = fakeSidebar({ current: 70, viewport: 600 });
  const storage = fakeStorage({ [sidebarKey(area)]: '0' });
  keepSidebarScroll(area, storage, fakeWindow());
  // Link 70 ends at 2556; with 16 pixels below it the sidebar scrolls to 2556 + 16 - 600 = 1972.
  assert.equal(area.scrollTop, 1972);
});

test('sidebars with different links keep separate positions', () => {
  const docs = fakeSidebar({ count: 10, hrefs: Array.from({ length: 10 }, (_, i) => `/docs/page-${i}/`) });
  const components = fakeSidebar();
  assert.notEqual(sidebarKey(docs), sidebarKey(components));
  assert.ok(sidebarKey(components).startsWith(STORAGE_PREFIX));
  assert.equal(sidebarKey(components), sidebarKey(fakeSidebar()));
});

test('broken or missing storage leaves the sidebar working', () => {
  const throwing = {
    getItem: () => { throw new Error('denied'); },
    setItem: () => { throw new Error('denied'); },
  };
  const area = fakeSidebar({ current: 3 });
  const win = fakeWindow();
  assert.doesNotThrow(() => keepSidebarScroll(area, throwing, win));
  assert.doesNotThrow(() => win.leave());
  assert.doesNotThrow(() => keepSidebarScroll(fakeSidebar(), undefined, fakeWindow()));

  const junk = fakeSidebar({ current: 3 });
  keepSidebarScroll(junk, fakeStorage({ [sidebarKey(junk)]: 'not a number' }), fakeWindow());
  assert.equal(junk.scrollTop, 0);
});

test('targetScrollTop stays within the scrollable range', () => {
  assert.equal(targetScrollTop({ saved: 99999, active: null, viewport: 600, max: 2280 }), 2280);
  assert.equal(targetScrollTop({ saved: -50, active: null, viewport: 600, max: 2280 }), 0);
  assert.equal(targetScrollTop({ saved: null, active: null, viewport: 600, max: 2280 }), null);
});
