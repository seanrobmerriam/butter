import { ownParts, ownTarget } from "../lib/dom";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type ReadonlySignal,
  type Signal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContextProvider,
  useSignal,
  useTask$,
  useVisibleTask$,
} from "@qwik.dev/core";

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
  onStepChange$?: QRL<(step: number) => void>;
}

const scope = "[data-stepper]";

export const StepperStateKey = createContextId<ReadonlySignal<StepperState>>(
  "astroaccess.stepper.state",
);

export default component$<
  StepperProps &
    StepperModels &
    Omit<
      PropsOf<"div">,
      "orientation" | "linear" | "step" | "onStepChange$" | "class" | "style" | "ref"
    > & { class?: ClassList; style?: CSSProperties; ref?: Signal<Element | undefined> }
>(
  ({
    orientation = "horizontal",
    linear = false,
    step: stepProp,
    onStepChange$,
    class: className,
    style,
    ref,
    ...attributes
  }) => {
    const stepLocal = useSignal<number>(0);
    const step = useComputed$(() => (stepProp === undefined ? stepLocal.value : stepProp));

    const setStep = $(async (next: number) => {
      if (stepProp === undefined) stepLocal.value = next;
      await onStepChange$?.(next);
    });

    const root = useSignal<HTMLDivElement>();
    const total = useSignal(0);
    const reached = useSignal(step.value);
    const state = useComputed$((): StepperState => ({
      active: step.value,
      total: total.value,
      reached: reached.value,
      linear,
    }));

    useContextProvider(StepperStateKey, state);

    useVisibleTask$(
      () => {
        total.value = ownParts(root.value ?? null, "[data-stepper-item]", scope).length;
      },
      { strategy: "document-ready" },
    );

    const previousStep = useSignal(() => step.value);
    useTask$(
      ({ track }) => {
        const next = track(step);
        if (Object.is(next, previousStep.value)) return;
        previousStep.value = next;
        reached.value = Math.max(reached.value, next);
      },
      { deferUpdates: false },
    );

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const trigger = ownTarget(event.target, element, "[data-stepper-trigger]", scope);
      const item = trigger?.closest<HTMLElement>("[data-stepper-item]");
      const next = Number(item?.dataset["step"] ?? "-1");
      if (next < 0 || (linear && next > reached.value)) return;
      await setStep(next);
    });

    return (
      <div
        ref={(element) => {
          root.value = element;
          if (ref) ref.value = element;
        }}
        class={[
          "stepper flex",
          orientation === "horizontal" ? "w-full flex-row items-center" : "flex-col",
          className,
        ]}
        data-stepper="true"
        data-orientation={orientation}
        data-active-step={step.value}
        data-linear={linear ? "true" : undefined}
        aria-label="Progress"
        style={style}
        {...attributes}
      >
        <nav
          role="presentation"
          class="contents"
          onClick$={(event, element) => onClick(event, element)}
        >
          <Slot />
        </nav>
      </div>
    );
  },
);
//# sourceMappingURL=Stepper.tsx.map
