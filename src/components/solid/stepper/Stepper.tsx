import { cx } from "../_unframework/cx";
import { ownParts, ownTarget } from "../lib/dom";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createReaction,
  createSignal,
  mergeProps,
  onCleanup,
  onMount,
  splitProps,
  untrack,
} from "solid-js";

export interface StepperState {
  /** The active step, from 0. */
  active: number;
  /** How many steps there are. */
  total: number;
  /** The furthest step reached, in linear mode; the steps past it are locked. */
  reached: number;
  linear: boolean;
}

export interface StepperProps {
  orientation?: "horizontal" | "vertical";
  /**
   * Gate navigation: steps beyond the furthest step reached so far can't be
   * clicked. Advance by setting `v-model:step` (from a Next button) instead.
   */
  linear?: boolean;
}

export interface StepperModels {
  step?: number;
  onStepChange?: (value: number) => void;
}

export interface StepperSlots {
  children?: JSX.Element;
}

export const StepperStateKey = createContext<{ readonly value: StepperState }>();

const scope = "[data-stepper]";

export default function Stepper(
  rawProps: StepperProps &
    StepperModels &
    StepperSlots &
    Omit<ComponentProps<"div">, "orientation" | "linear" | "children" | "step" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { orientation: "horizontal", linear: false } satisfies Partial<StepperProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "orientation",
    "linear",
    "children",
    "step",
    "onStepChange",
    "class",
  ]);

  const [localStep, setLocalStep] = createSignal<number>(0);
  const step = () => (props.step === undefined ? localStep() : props.step);

  function setStep(next: number) {
    setLocalStep(next);
    props.onStepChange?.(next);
  }

  let root: HTMLDivElement | null = null;
  const [total, setTotal] = createSignal(0);
  const [reached, setReached] = createSignal(untrack(() => step()));
  const state = createMemo((): StepperState => ({
    active: step(),
    total: total(),
    reached: reached(),
    linear: props.linear,
  }));

  onMount(() => {
    setTotal(ownParts(root, "[data-stepper-item]", scope).length);
  });

  createWatcher(
    () => step(),
    (next) => {
      setReached(Math.max(reached(), next));
    },
  );

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-stepper-trigger]", scope);
    const item = trigger?.closest<HTMLElement>("[data-stepper-item]");
    const next = Number(item?.dataset["step"] ?? "-1");
    if (next < 0 || (props.linear && next > reached())) return;
    setStep(next);
  }

  return (
    <StepperStateKey.Provider
      value={{
        get value() {
          return state();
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
        class={cx(
          "stepper flex",
          props.orientation === "horizontal" ? "w-full flex-row items-center" : "flex-col",
          props.class,
        )}
        data-stepper="true"
        data-orientation={props.orientation}
        data-active-step={step()}
        data-linear={props.linear ? "true" : undefined}
        aria-label="Progress"
        {...others}
      >
        <nav role="presentation" class="contents" onClick={(event) => onClick(event)}>
          {props.children}
        </nav>
      </div>
    </StepperStateKey.Provider>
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
//# sourceMappingURL=Stepper.tsx.map
