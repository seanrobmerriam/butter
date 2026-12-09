import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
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

export interface DropdownMenuProps {
  /** When true, selecting an item does not close the menu (e.g. color pickers). */
  keepOpen?: boolean;
}

export interface DropdownMenuModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface DropdownMenuSlots {
  children?: JSX.Element;
}

export const DropdownMenuOpenKey = createContext<{ readonly value: boolean }>();

export const DropdownMenuContentIdKey = createContext<string>();

const scope = "[data-dropdown]";

export default function DropdownMenu(
  rawProps: DropdownMenuProps &
    DropdownMenuModels &
    DropdownMenuSlots &
    Omit<
      ComponentProps<"div">,
      "keepOpen" | "children" | "open" | "style" | "onClick" | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const props = mergeProps({ keepOpen: false } satisfies Partial<DropdownMenuProps>, rawProps);
  const [, others] = splitProps(props, [
    "keepOpen",
    "children",
    "open",
    "onOpenChange",
    "class",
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
  const id = `uf-id-${createUniqueId()}`;
  const isOpen = createMemo(() => open());

  onMount(() => onCleanup(() => document.removeEventListener("click", onDocumentClick)));

  createWatcher(
    () => open(),
    (value) => {
      if (value) focusFirstItem(ownPart(root, "[data-menu-content]", scope));
    },
  );

  function onDocumentClick(event: MouseEvent) {
    const target = event.target;
    if (open() && target instanceof Node && !root?.contains(target)) setOpen(false);
  }

  onMount(() => document.addEventListener("click", onDocumentClick));

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-menu-trigger]", scope))
      setOpen(!open());
    else if (!props.keepOpen && closesMenu(event.target, root)) setOpen(false);
  }

  function onKeydown(event: KeyboardEvent) {
    if (!open()) return;
    if (event.key === "Escape" && !inSubmenu(event.target, root)) {
      setOpen(false);
      ownPart(root, "[data-menu-trigger]", scope)?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <DropdownMenuOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <DropdownMenuContentIdKey.Provider value={`${id}-content`}>
        <div
          ref={(element) => {
            root = element;
            onCleanup(() => {
              root = null;
            });
          }}
          role="presentation"
          class={
            props.class
              ? `relative inline-block text-left ${props.class}`
              : "relative inline-block text-left"
          }
          data-dropdown="true"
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
      </DropdownMenuContentIdKey.Provider>
    </DropdownMenuOpenKey.Provider>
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
//# sourceMappingURL=DropdownMenu.tsx.map
