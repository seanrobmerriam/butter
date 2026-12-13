import { clickTarget, ownTarget } from "../lib/dom";
import { itemByValue, selectableItems, stepActive } from "./match";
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

export interface CommandState {
  /** What the CommandInput holds. */
  query: string;
  /** The highlighted item's value. */
  active: string;
  /** How many items match the query. */
  matches: number;
}

export interface CommandEvents {
  onSelect?: (value: string) => void;
}

export interface CommandSlots {
  children?: JSX.Element;
}

export const CommandStateKey = createContext<{ readonly value: CommandState }>();

export const CommandIdKey = createContext<string>();

const scope = "[data-command]";

export default function Command(
  props: CommandEvents &
    CommandSlots &
    Omit<
      ComponentProps<"div">,
      | "onSelect"
      | "children"
      | "style"
      | "onInput"
      | "onClick"
      | "onMouseOver"
      | "onFocusIn"
      | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onInput?: Extract<ComponentProps<"div">["onInput"], (event: never) => void>;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onMouseOver?: Extract<ComponentProps<"div">["onMouseOver"], (event: never) => void>;
      onFocusIn?: Extract<ComponentProps<"div">["onFocusIn"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, [
    "onSelect",
    "children",
    "class",
    "onInput",
    "onClick",
    "onMouseOver",
    "onFocusIn",
    "onKeyDown",
  ]);

  let root: HTMLDivElement | null = null;
  const [query, setQuery] = createSignal("");
  const [active, setActive] = createSignal("");
  const [matches, setMatches] = createSignal(0);
  const id = `uf-id-${createUniqueId()}`;
  const state = createMemo((): CommandState => ({
    query: query(),
    active: active(),
    matches: matches(),
  }));

  function refresh() {
    const items = selectableItems(root);
    setMatches(items.length);
    if (!items.some((item) => item.dataset["value"] === active()))
      setActive(items[0]?.dataset["value"] ?? "");
  }

  onMount(() => refresh());

  createWatcher(query, () => refresh());

  function onInput(event: Event) {
    const target = event.target;
    if (
      target instanceof HTMLInputElement &&
      ownTarget(target, event.currentTarget, "[data-command-input]", scope)
    ) {
      setQuery(target.value);
    }
  }

  function onClick(event: MouseEvent) {
    const item = ownTarget(event.target, event.currentTarget, "[data-command-item]", scope);
    const value = item?.dataset["value"];
    if (value === undefined || item?.dataset["disabled"] === "true") return;
    setActive(value);
    props.onSelect?.(value);
  }

  function onPoint(target: EventTarget | null, self: EventTarget | null) {
    const value = ownTarget(target, self, "[data-command-item]", scope)?.dataset["value"];
    if (value !== undefined) setActive(value);
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      setActive(stepActive(root, active(), event.key === "ArrowDown" ? 1 : -1) ?? active());
    } else if (event.key === "Enter") {
      clickTarget(itemByValue(root, active()));
    }
  }

  return (
    <CommandStateKey.Provider
      value={{
        get value() {
          return state();
        },
      }}
    >
      <CommandIdKey.Provider value={id}>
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
              ? `flex h-full w-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground ${props.class}`
              : "flex h-full w-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground"
          }
          data-command="true"
          onInput={(event) => {
            onInput(event);
            props.onInput?.(event);
          }}
          onClick={(event) => {
            onClick(event);
            props.onClick?.(event);
          }}
          onMouseOver={(event) => {
            onPoint(event.target, event.currentTarget);
            props.onMouseOver?.(event);
          }}
          onFocusIn={(event) => {
            onPoint(event.target, event.currentTarget);
            props.onFocusIn?.(event);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter")
              event.preventDefault();
            onKeydown(event);
            props.onKeyDown?.(event);
          }}
          {...others}
        >
          {props.children}
        </div>
      </CommandIdKey.Provider>
    </CommandStateKey.Provider>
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
//# sourceMappingURL=Command.tsx.map
