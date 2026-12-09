import { cx } from "../_unframework/cx";
import { SIDEBAR_TOGGLE, isMobileViewport, readSidebarState, writeSidebarState } from "./toggle";
import {
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  createReaction,
  createSignal,
  mergeProps,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";
import "./Sidebar.uf.tsx.css";

export interface SidebarProps {
  side?: "left" | "right";
  /**
   * true: collapses off-canvas (width 0). "icon": collapses to a 3rem icon
   * rail on desktop (labels hidden). false: cannot collapse.
   */
  collapsible?: boolean | "icon";
  /** Open at first, when `v-model:open` isn't bound. */
  defaultOpen?: boolean;
  /**
   * localStorage key. When set, the open/collapsed state survives page
   * loads (desktop only; mobile always starts closed).
   */
  persist?: string;
}

export interface SidebarModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface SidebarSlots {
  children?: JSX.Element;
}

export default function Sidebar(
  rawProps: SidebarProps &
    SidebarModels &
    SidebarSlots &
    Omit<
      ComponentProps<"aside">,
      "side" | "collapsible" | "defaultOpen" | "persist" | "children" | "open" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { side: "left", collapsible: true, defaultOpen: true } satisfies Partial<SidebarProps>,
    rawProps,
  );
  const [, rest] = splitProps(props, [
    "side",
    "collapsible",
    "defaultOpen",
    "persist",
    "children",
    "open",
    "onOpenChange",
    "class",
  ]);

  const [localOpen, setLocalOpen] = createSignal<boolean>();
  const open = () => (props.open === undefined ? localOpen() : props.open);

  function setOpen(next: boolean) {
    setLocalOpen(next);
    props.onOpenChange?.(next);
  }

  let panel: HTMLElement | null = null;
  const [mobile, setMobile] = createSignal(false);
  const isOpen = createMemo(() => open() ?? props.defaultOpen);

  function toggle() {
    setOpen(!isOpen());
  }

  function onResize() {
    const next = isMobileViewport();
    // On mobile, the sidebar starts closed
    if (next && !mobile() && isOpen()) setOpen(false);
    setMobile(next);
  }

  onMount(() => {
    onResize();
    // Restore persisted state (desktop only; mobile always starts closed)
    const stored = props.persist && !mobile() ? readSidebarState(props.persist) : null;
    if (stored !== null) setOpen(stored);
    window.addEventListener("resize", onResize);
    panel?.addEventListener(SIDEBAR_TOGGLE, toggle);
  });

  onMount(() => onCleanup(() => window.removeEventListener("resize", onResize)));

  createWatcher(isOpen, (value) => {
    if (props.persist && !mobile()) writeSidebarState(props.persist, value);
  });

  return (
    <>
      <Show when={mobile() && isOpen()}>
        <div
          class="fixed inset-0 z-40 bg-black/50"
          aria-hidden="true"
          data-sidebar-backdrop="true"
          onClick={() => setOpen(false)}
          data-uf-4b96b208=""
        />
      </Show>
      <aside
        ref={(element) => {
          panel = element;
          onCleanup(() => {
            panel = null;
          });
        }}
        class={cx(
          "sidebar flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-sidebar-border",
          props.side === "left" ? "border-r" : "border-l",
          props.class,
        )}
        data-sidebar="true"
        data-side={props.side}
        data-state={isOpen() ? "open" : "closed"}
        data-collapsible={
          props.collapsible === "icon" ? "icon" : props.collapsible ? "true" : "false"
        }
        data-mobile={mobile() ? "true" : "false"}
        data-uf-4b96b208=""
        {...restAttributes(rest)}
      >
        {props.children}
      </aside>
    </>
  );
}

/** What the consumer passes, but the scope attributes of the styled parents, which the root keeps. */
function restAttributes(rest: object): Record<string, unknown> {
  const attributes: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(rest)) {
    if (!name.startsWith("data-uf-")) attributes[name] = value;
  }
  return attributes;
}

/** The watchers whose sources have changed since the last flush, in the order they changed. */
const queuedWatchers = new Set<() => void>();
let flushQueued = false;

/**
 * Vue's scheduler: queues a watcher whose sources have changed and, once the synchronous code that
 * changed them has finished, runs each queued watcher once, until none is queued: a Set's iteration
 * visits what a watcher's writes queue while it runs.
 */
function queueWatcher(run: () => void): void {
  queuedWatchers.add(run);
  if (flushQueued) return;
  flushQueued = true;
  queueMicrotask(() => {
    try {
      for (const watcher of queuedWatchers) {
        queuedWatchers.delete(watcher);
        watcher();
      }
    } finally {
      flushQueued = false;
    }
  });
}

/**
 * Vue's `watch`: once the value `source` reads has changed (by `Object.is`), calls `callback` back
 * when the code that changed it has finished, before the DOM updates, with the value at its last
 * callback and a cleanup registrar, whose cleanups run before the next callback and when the
 * component is removed.
 */
function createWatcher<T>(
  source: () => T,
  callback: (value: T, previous: T, onCleanup: (cleanup: () => void) => void) => unknown,
): void {
  const cleanups: (() => void)[] = [];
  const track = createReaction(() => queueWatcher(run));
  let last = read();
  onMount(() =>
    onCleanup(() => {
      queuedWatchers.delete(run);
      for (const cleanup of cleanups.splice(0)) cleanup();
    }),
  );

  function read(): T {
    let value!: T;
    track(() => {
      value = source();
    });
    return value;
  }

  function run(): void {
    const value = read();
    if (Object.is(value, last)) return;
    const previous = last;
    last = value;
    for (const cleanup of cleanups.splice(0)) cleanup();
    callback(value, previous, (cleanup) => cleanups.push(cleanup));
  }
}
//# sourceMappingURL=Sidebar.tsx.map
