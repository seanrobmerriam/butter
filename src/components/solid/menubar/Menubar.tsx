import { ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import { adjacentMenu, menuContent, menuTrigger, stepMegaItem, within } from "./menubar-nav";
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

export interface MenubarSlots {
  children?: JSX.Element;
}

export const MenubarActiveKey = createContext<{ readonly value: string | null }>();

const scope = "[data-menubar]";

export default function Menubar(
  props: MenubarSlots &
    Omit<
      ComponentProps<"div">,
      "children" | "style" | "onClick" | "onMouseOver" | "onFocusIn" | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onMouseOver?: Extract<ComponentProps<"div">["onMouseOver"], (event: never) => void>;
      onFocusIn?: Extract<ComponentProps<"div">["onFocusIn"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, [
    "children",
    "class",
    "onClick",
    "onMouseOver",
    "onFocusIn",
    "onKeyDown",
  ]);

  let root: HTMLDivElement | null = null;
  const [active, setActive] = createSignal<string | null>(null);
  const current = createMemo(() => active());

  onMount(() => onCleanup(() => document.removeEventListener("click", onDocumentClick)));

  createWatcher(
    () => active(),
    (menu) => {
      if (menu !== null) focusFirstItem(menuContent(root, menu));
    },
  );

  function onDocumentClick(event: MouseEvent) {
    const target = event.target;
    if (active() !== null && target instanceof Node && !root?.contains(target)) setActive(null);
  }

  onMount(() => document.addEventListener("click", onDocumentClick));

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-menubar-trigger]", scope);
    const menu = trigger?.dataset["menuId"];
    if (menu !== undefined) setActive(active() === menu ? null : menu);
    else if (closesMenu(event.target, root)) setActive(null);
  }

  function follow(target: EventTarget | null, self: EventTarget | null) {
    const menu = ownTarget(target, self, "[data-menubar-trigger]", scope)?.dataset["menuId"];
    if (active() !== null && menu !== undefined && menu !== active()) setActive(menu);
  }

  function onKeydown(event: KeyboardEvent) {
    const target = event.target;
    if (event.key === "Escape" && active() !== null && !inSubmenu(target, root)) {
      const menu = active()!;
      setActive(null);
      menuTrigger(root, menu)?.focus();
      return;
    }
    if (event.key === "Tab") {
      setActive(null);
      return;
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowDown")
      return;
    // Submenus handle their own arrows.
    if (inSubmenu(target, root) || within(target, "[data-menu-sub-trigger]")) return;
    const trigger = ownTarget(target, event.currentTarget, "[data-menubar-trigger]", scope);
    if (event.key === "ArrowDown") {
      const menu = trigger?.dataset["menuId"];
      if (menu !== undefined) setActive(menu);
      return;
    }
    if (within(target, "[data-menu-mega-item]")) {
      stepMegaItem(target, event.key === "ArrowRight" ? 1 : -1);
      return;
    }
    const from = trigger?.dataset["menuId"] ?? active();
    if (from === null || from === undefined) return;
    const next = adjacentMenu(root, from, event.key === "ArrowRight" ? 1 : -1);
    if (next === null) return;
    if (trigger && active() === null) menuTrigger(root, next)?.focus();
    else setActive(next);
  }

  return (
    <MenubarActiveKey.Provider
      value={{
        get value() {
          return current();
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
        role="menubar"
        tabindex="-1"
        class={
          props.class
            ? `flex h-9 items-center gap-1 rounded-md border bg-background p-1 ${props.class}`
            : "flex h-9 items-center gap-1 rounded-md border bg-background p-1"
        }
        data-menubar="true"
        onClick={(event) => {
          onClick(event);
          props.onClick?.(event);
        }}
        onMouseOver={(event) => {
          follow(event.target, event.currentTarget);
          props.onMouseOver?.(event);
        }}
        onFocusIn={(event) => {
          follow(event.target, event.currentTarget);
          props.onFocusIn?.(event);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowDown")
            event.preventDefault();
          onKeydown(event);
          props.onKeyDown?.(event);
        }}
        {...others}
      >
        {props.children}
      </div>
    </MenubarActiveKey.Provider>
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
//# sourceMappingURL=Menubar.tsx.map
