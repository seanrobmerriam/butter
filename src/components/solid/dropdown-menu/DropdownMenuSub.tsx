import { ownPart, ownTarget } from "../lib/dom";
import { focusFirstItem } from "../lib/menu";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createReaction,
  createSignal,
  createUniqueId,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";

export interface DropdownMenuSubSlots {
  children?: JSX.Element;
}

export const DropdownMenuSubOpenKey = createContext<{ readonly value: boolean }>();

export const DropdownMenuSubContentIdKey = createContext<string>();

const scope = "[data-menu-sub]";

export default function DropdownMenuSub(
  props: DropdownMenuSubSlots &
    Omit<
      ComponentProps<"div">,
      "children" | "style" | "onMouseEnter" | "onMouseLeave" | "onClick" | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onMouseEnter?: Extract<ComponentProps<"div">["onMouseEnter"], (event: never) => void>;
      onMouseLeave?: Extract<ComponentProps<"div">["onMouseLeave"], (event: never) => void>;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, [
    "children",
    "class",
    "onMouseEnter",
    "onMouseLeave",
    "onClick",
    "onKeyDown",
  ]);

  let root: HTMLDivElement | null = null;
  const [open, setOpen] = createSignal(false);
  const [byKey, setByKey] = createSignal(false);
  const [timer, setTimer] = createSignal<ReturnType<typeof setTimeout> | null>(null);
  const id = `uf-id-${createUniqueId()}`;
  const isOpen = createMemo(() => open());

  onMount(() => onCleanup(() => clearTimer()));

  createWatcher(
    () => open(),
    (value) => {
      if (value && byKey()) focusFirstItem(ownPart(root, "[data-menu-sub-content]", scope));
    },
  );

  function clearTimer() {
    if (timer() !== null) clearTimeout(timer());
    setTimer(null);
  }

  function show() {
    clearTimer();
    setByKey(false);
    setOpen(true);
  }

  function hide() {
    clearTimer();
    setTimer(
      setTimeout(() => {
        setOpen(false);
      }, 100),
    );
  }

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-menu-sub-trigger]", scope)) {
      setByKey(event.detail === 0);
      setOpen(true);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    const self = event.currentTarget;
    if (
      event.key === "ArrowRight" &&
      ownTarget(event.target, self, "[data-menu-sub-trigger]", scope)
    ) {
      setByKey(true);
      setOpen(true);
    } else if (
      (event.key === "ArrowLeft" || event.key === "Escape") &&
      ownTarget(event.target, self, "[data-menu-sub-content]", scope)
    ) {
      setOpen(false);
      ownPart(root, "[data-menu-sub-trigger]", scope)?.focus();
    }
  }

  return (
    <DropdownMenuSubOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <DropdownMenuSubContentIdKey.Provider value={`${id}-content`}>
        <div
          ref={(element) => {
            root = element;
            onCleanup(() => {
              root = null;
            });
          }}
          role="presentation"
          class={props.class ? `relative ${props.class}` : "relative"}
          data-menu-sub="true"
          data-state={isOpen() ? "open" : "closed"}
          onMouseEnter={(event) => {
            show();
            props.onMouseEnter?.(event);
          }}
          onMouseLeave={(event) => {
            hide();
            props.onMouseLeave?.(event);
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
      </DropdownMenuSubContentIdKey.Provider>
    </DropdownMenuSubOpenKey.Provider>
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
//# sourceMappingURL=DropdownMenuSub.tsx.map
