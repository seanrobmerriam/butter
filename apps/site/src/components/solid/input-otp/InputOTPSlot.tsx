import { cx } from "../_unframework/cx";
import { scopeAttributes } from "../_unframework/scopeAttributes";
import { type InputOTPContext, InputOTPContextKey, InputOTPValueKey } from "./InputOTP";
import { cleanChar } from "./otp";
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
  untrack,
  useContext,
} from "solid-js";

export interface InputOTPSlotProps {
  /** Index of the slot (0-based) */
  index: number;
  /** Whether to show an invalid state */
  invalid?: boolean;
}

export default function InputOTPSlot(
  rawProps: InputOTPSlotProps &
    Omit<ComponentProps<"input">, "index" | "invalid" | "style" | "onInput" | "onFocus" | "ref"> & {
      style?: JSX.CSSProperties;
      onInput?: Extract<ComponentProps<"input">["onInput"], (event: never) => void>;
      onFocus?: Extract<ComponentProps<"input">["onFocus"], (event: never) => void>;
    } & Pick<ComponentProps<"div">, "ref">,
) {
  const props = mergeProps({ invalid: false } satisfies Partial<InputOTPSlotProps>, rawProps);
  const [, rest] = splitProps(props, ["index", "invalid", "ref", "class", "onInput", "onFocus"]);

  const empty = createMemo(() => "");
  const value = useContext(InputOTPValueKey) ?? {
    get value() {
      return empty();
    },
  };
  const alone = createMemo((): InputOTPContext | undefined => undefined);
  const otp = useContext(InputOTPContextKey) ?? {
    get value() {
      return alone();
    },
  };
  const [char, setChar] = createSignal(untrack(() => (value.value[props.index] ?? "").trim()));

  createWatcher(
    () => value.value[props.index] ?? "",
    (next) => {
      setChar(next.trim());
    },
  );

  function sanitize() {
    setChar(cleanChar(char(), otp.value?.pattern ?? "^[0-9]*$"));
  }

  return (
    <div
      data-otp-slot-wrapper="true"
      class="group relative"
      {...scopeAttributes(props)}
      ref={props.ref}
    >
      <input
        type="text"
        inputmode="numeric"
        autocomplete="one-time-code"
        disabled={otp.value?.disabled ?? false}
        class={cx(
          "relative w-10 h-12 text-center text-lg font-medium",
          "bg-background border border-input rounded-md",
          "transition-all duration-150",
          "focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/10 focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          props.invalid
            ? "border-destructive focus:border-destructive focus:ring-destructive/10"
            : null,
          props.class,
        )}
        data-otp-slot="true"
        data-otp-index={props.index}
        data-filled={char() ? "true" : undefined}
        aria-label={`Digit ${props.index + 1}`}
        aria-invalid={props.invalid ? "true" : undefined}
        value={char()}
        onInput={(event_1) => {
          setChar(event_1.currentTarget.value);
          props.onInput?.(event_1);
        }}
        onInput={(event) => {
          sanitize();
          props.onInput?.(event);
        }}
        onFocus={(event) => {
          (event.target as HTMLInputElement).select();
          props.onFocus?.(event);
        }}
        {...restAttributes(rest)}
      />
      <Show when={char() === ""}>
        <div class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0 group-focus-within:opacity-100">
          <div class="w-px h-6 bg-foreground animate-pulse" />
        </div>
      </Show>
    </div>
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
//# sourceMappingURL=InputOTPSlot.tsx.map
