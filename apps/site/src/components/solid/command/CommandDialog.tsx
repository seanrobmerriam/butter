import {
  activeElement,
  cancelDefault,
  focusFirst,
  inOwnModal,
  isHotkey,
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
  mergeProps,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";

export interface CommandDialogIds {
  content: string;
  title: string;
  description: string;
}

export interface CommandDialogProps {
  /** Cmd/Ctrl + this key toggles the dialog from anywhere in the page; "" turns it off. */
  hotkey?: string;
}

export interface CommandDialogModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface CommandDialogSlots {
  children?: JSX.Element;
}

export const CommandDialogOpenKey = createContext<{ readonly value: boolean }>();

export const CommandDialogIdsKey = createContext<CommandDialogIds>();

const scope = "[data-command-dialog]";

export default function CommandDialog(
  rawProps: CommandDialogProps &
    CommandDialogModels &
    CommandDialogSlots &
    Omit<
      ComponentProps<"div">,
      "hotkey" | "children" | "open" | "style" | "onClick" | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const props = mergeProps({ hotkey: "k" } satisfies Partial<CommandDialogProps>, rawProps);
  const [, others] = splitProps(props, [
    "hotkey",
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
      document.removeEventListener("keydown", onHotkey);
      if (open()) unlockScroll();
    }),
  );

  createWatcher(
    () => open(),
    (value) => {
      if (value) {
        setReturnFocus(activeElement());
        lockScroll();
        focusFirst(ownPart(root, "[data-command-dialog-content]", scope));
      } else {
        unlockScroll();
        returnFocus()?.focus();
        setReturnFocus(null);
      }
    },
  );

  function onHotkey(event: KeyboardEvent) {
    if (!isHotkey(event, props.hotkey)) return;
    cancelDefault(event);
    setOpen(!open());
  }

  onMount(() => document.addEventListener("keydown", onHotkey));

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-command-dialog-trigger]", scope)) setOpen(true);
    else if (
      ownTarget(target, self, "[data-command-dialog-close]", scope) ||
      ownTarget(target, self, "[data-command-dialog-overlay]", scope) ||
      ownTarget(target, self, "[data-command-item]:not([data-disabled='true'])", scope)
    )
      setOpen(false);
  }

  function onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      open() &&
      inOwnModal(event.target, ownPart(root, "[data-command-dialog-content]", scope))
    ) {
      setOpen(false);
    }
  }

  return (
    <CommandDialogOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <CommandDialogIdsKey.Provider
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
          data-command-dialog="true"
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
      </CommandDialogIdsKey.Provider>
    </CommandDialogOpenKey.Provider>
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
//# sourceMappingURL=CommandDialog.tsx.map
