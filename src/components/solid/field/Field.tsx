import { wireFieldControl } from "./field-control";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createReaction,
  createUniqueId,
  mergeProps,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";

export interface FieldProps {
  /** Marks the field invalid: sets aria-invalid on the control and shows FieldError. */
  invalid?: boolean;
}

export interface FieldIds {
  control: string;
  description: string;
  error: string;
}

export interface FieldSlots {
  children?: JSX.Element;
}

export const FieldIdsKey = createContext<FieldIds>();

export const FieldInvalidKey = createContext<{ readonly value: boolean }>();

export default function Field(
  rawProps: FieldProps &
    FieldSlots &
    Omit<ComponentProps<"div">, "invalid" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ invalid: false } satisfies Partial<FieldProps>, rawProps);
  const [, others] = splitProps(props, ["invalid", "children", "class"]);

  let root: HTMLDivElement | null = null;
  const id = `uf-id-${createUniqueId()}`;
  const ids: FieldIds = {
    control: `${id}-control`,
    description: `${id}-description`,
    error: `${id}-error`,
  };
  const isInvalid = createMemo(() => props.invalid);

  onMount(() => {
    if (root) wireFieldControl(root, ids, props.invalid);
  });

  createWatcher(
    () => props.invalid,
    (value) => {
      if (root) wireFieldControl(root, ids, value);
    },
  );

  return (
    <FieldIdsKey.Provider value={ids}>
      <FieldInvalidKey.Provider
        value={{
          get value() {
            return isInvalid();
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
          class={props.class ? `grid gap-2 ${props.class}` : "grid gap-2"}
          data-field="true"
          data-invalid={isInvalid() ? "true" : undefined}
          {...others}
        >
          {props.children}
        </div>
      </FieldInvalidKey.Provider>
    </FieldIdsKey.Provider>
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
//# sourceMappingURL=Field.tsx.map
