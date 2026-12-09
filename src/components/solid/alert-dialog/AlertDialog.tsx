import {
  activeElement,
  focusFirst,
  inOwnModal,
  lockScroll,
  ownPart,
  ownTarget,
  unlockScroll,
} from "../lib/dom";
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

export interface AlertDialogIds {
  content: string;
  title: string;
  description: string;
}

export interface AlertDialogModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface AlertDialogSlots {
  children?: JSX.Element;
}

export const AlertDialogOpenKey = createContext<{ readonly value: boolean }>();

export const AlertDialogIdsKey = createContext<AlertDialogIds>();

const scope = "[data-alert-dialog]";

export default function AlertDialog(
  props: AlertDialogModels &
    AlertDialogSlots &
    Omit<ComponentProps<"div">, "children" | "open" | "style" | "onClick" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, [
    "children",
    "open",
    "onOpenChange",
    "onClick",
    "onKeyDown",
  ]);

  const [localOpen, setLocalOpen] = createSignal<boolean>(false);
  const open = () => (props.open === undefined ? localOpen() : props.open);

  function setOpen(next: boolean) {
    setLocalOpen(next);
    props.onOpenChange?.(next);
  }

  let root: HTMLDivElement | null = null;
  const [returnFocus, setReturnFocus] = createSignal<HTMLElement | null>(null);
  const id = `uf-id-${createUniqueId()}`;
  const isOpen = createMemo(() => open());

  onMount(() =>
    onCleanup(() => {
      if (open()) unlockScroll();
    }),
  );

  createWatcher(
    () => open(),
    (value) => {
      if (value) {
        setReturnFocus(activeElement());
        lockScroll();
        focusFirst(ownPart(root, "[data-alert-dialog-content]", scope));
      } else {
        unlockScroll();
        returnFocus()?.focus();
        setReturnFocus(null);
      }
    },
  );

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-alert-dialog-trigger]", scope)) setOpen(true);
    else if (
      ownTarget(target, self, "[data-alert-dialog-action]", scope) ||
      ownTarget(target, self, "[data-alert-dialog-cancel]", scope)
    )
      setOpen(false);
  }

  function onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      open() &&
      inOwnModal(event.target, ownPart(root, "[data-alert-dialog-content]", scope))
    ) {
      setOpen(false);
    }
  }

  return (
    <AlertDialogOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <AlertDialogIdsKey.Provider
        value={{ content: `${id}-content`, title: `${id}-title`, description: `${id}-description` }}
      >
        <div
          ref={(element) => {
            root = element;
            onCleanup(() => {
              root = null;
            });
          }}
          role="presentation"
          data-alert-dialog="true"
          data-state={isOpen() ? "open" : "closed"}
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
      </AlertDialogIdsKey.Provider>
    </AlertDialogOpenKey.Provider>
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
//# sourceMappingURL=AlertDialog.tsx.map
