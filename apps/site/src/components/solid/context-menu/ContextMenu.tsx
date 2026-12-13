import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createReaction,
  createSignal,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";

export interface ContextMenuPosition {
  x: number;
  y: number;
}

export interface ContextMenuSlots {
  children?: JSX.Element;
}

export const ContextMenuOpenKey = createContext<{ readonly value: boolean }>();

export const ContextMenuPositionKey = createContext<{ readonly value: ContextMenuPosition }>();

const scope = "[data-context-menu]";

export default function ContextMenu(
  props: ContextMenuSlots &
    Omit<
      ComponentProps<"div">,
      "children" | "style" | "onContextMenu" | "onClick" | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onContextMenu?: Extract<ComponentProps<"div">["onContextMenu"], (event: never) => void>;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, [
    "children",
    "class",
    "onContextMenu",
    "onClick",
    "onKeyDown",
  ]);

  let root: HTMLDivElement | null = null;
  const [open, setOpen] = createSignal(false);
  const [position, setPosition] = createSignal<ContextMenuPosition>({ x: 0, y: 0 });
  const isOpen = createMemo(() => open());
  const at = createMemo(() => position());

  onMount(() => onCleanup(() => document.removeEventListener("click", onDocumentClick)));

  createWatcher(
    () => open(),
    (value) => {
      if (value) focusFirstItem(ownPart(root, "[data-menu-content]", scope));
    },
  );

  function onDocumentClick(event: MouseEvent) {
    const target = event.target;
    if (
      open() &&
      target instanceof Node &&
      !ownPart(root, "[data-menu-content]", scope)?.contains(target)
    ) {
      setOpen(false);
    }
  }

  onMount(() => document.addEventListener("click", onDocumentClick));

  function onContextmenu(event: MouseEvent) {
    if (!ownTarget(event.target, event.currentTarget, "[data-context-menu-trigger]", scope)) return;
    setPosition({ x: event.clientX, y: event.clientY });
    setOpen(true);
  }

  function onClick(event: MouseEvent) {
    if (closesMenu(event.target, root)) setOpen(false);
  }

  function onKeydown(event: KeyboardEvent) {
    if (!open()) return;
    if ((event.key === "Escape" && !inSubmenu(event.target, root)) || event.key === "Tab")
      setOpen(false);
  }

  return (
    <ContextMenuOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <ContextMenuPositionKey.Provider
        value={{
          get value() {
            return at();
          },
        }}
      >
        <div
          ref={(element) => {
            root = element;
            onCleanup(() => {
              root = null;
            });
          }}
          role="presentation"
          class={props.class ? `relative ${props.class}` : "relative"}
          data-context-menu="true"
          data-state={isOpen() ? "open" : "closed"}
          onContextMenu={(event) => {
            onContextmenu(event);
            props.onContextMenu?.(event);
          }}
          onClick={(event) => {
            onClick(event);
            props.onClick?.(event);
          }}
          onKeyDown={(event) => {
            onKeydown(event);
            props.onKeyDown?.(event);
          }}
          {...others}
        >
          {props.children}
        </div>
      </ContextMenuPositionKey.Provider>
    </ContextMenuOpenKey.Provider>
  );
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
 * when the code that changed it has finished, after the DOM updates, with the value at its last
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
//# sourceMappingURL=ContextMenu.tsx.map
