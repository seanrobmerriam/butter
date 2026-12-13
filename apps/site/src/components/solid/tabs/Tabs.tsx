import { cx } from "../_unframework/cx";
import { ownTarget } from "../lib/dom";
import { readSearchParam, writeSearchParam } from "./url";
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

export type TabsOrientation = "horizontal" | "vertical";

export interface TabsContext {
  /** Prefix of the trigger and panel ids, which add the tab's value. */
  idBase: string;
  orientation: TabsOrientation;
}

export interface TabsProps {
  /** The tab selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  orientation?: TabsOrientation;
  /**
   * Sync the active tab with a URL search param of this name, so the
   * selected tab survives reloads and can be shared as a link.
   */
  syncKey?: string;
}

export interface TabsModels {
  value?: string;
  onValueChange?: (value: string) => void;
}

export interface TabsSlots {
  children?: JSX.Element;
}

export const TabsValueKey = createContext<{ readonly value: string }>();

export const TabsContextKey = createContext<{ readonly value: TabsContext | undefined }>();

const scope = "[data-tabs]";

export default function Tabs(
  rawProps: TabsProps &
    TabsModels &
    TabsSlots &
    Omit<
      ComponentProps<"div">,
      "defaultValue" | "orientation" | "syncKey" | "children" | "value" | "style" | "onClick"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { defaultValue: "", orientation: "horizontal" } satisfies Partial<TabsProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "defaultValue",
    "orientation",
    "syncKey",
    "children",
    "value",
    "onValueChange",
    "class",
    "onClick",
  ]);

  const [localValue, setLocalValue] = createSignal<string>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const id = `uf-id-${createUniqueId()}`;
  const selected = createMemo(() => value() ?? props.defaultValue);
  const context = createMemo((): TabsContext | undefined => ({
    idBase: id,
    orientation: props.orientation,
  }));

  onMount(() => {
    const fromUrl = props.syncKey ? readSearchParam(props.syncKey) : null;
    if (fromUrl) setValue(fromUrl);
  });

  createWatcher(selected, (next) => {
    if (props.syncKey) writeSearchParam(props.syncKey, next);
  });

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-tabs-trigger]", scope);
    const next = trigger?.dataset["value"];
    if (next !== undefined && !trigger?.hasAttribute("disabled")) setValue(next);
  }

  return (
    <TabsValueKey.Provider
      value={{
        get value() {
          return selected();
        },
      }}
    >
      <TabsContextKey.Provider
        value={{
          get value() {
            return context();
          },
        }}
      >
        <div
          role="presentation"
          class={cx(
            "w-full",
            props.orientation === "vertical" ? "grid grid-cols-1 lg:grid-cols-2 gap-4" : null,
            props.class,
          )}
          data-tabs="true"
          data-orientation={props.orientation}
          onClick={(event) => {
            onClick(event);
            props.onClick?.(event);
          }}
          {...others}
        >
          {props.children}
        </div>
      </TabsContextKey.Provider>
    </TabsValueKey.Provider>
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
//# sourceMappingURL=Tabs.tsx.map
