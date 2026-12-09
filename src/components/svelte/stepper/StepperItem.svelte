<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { StepperState } from "./Stepper.svelte";
  import { stepState } from "./steps";

  export interface StepperItemProps {
    /** The step's index, from 0. */
    step: number;
  }

  export const StepperItemStepKey = Symbol("astroaccess.stepper.item-step") as symbol & {
    readonly __value: number;
  };
</script>

<script lang="ts">
  import { StepperStateKey } from "./Stepper.svelte";
  import { type Snippet, getContext, hasContext, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "step" | "children" | "class" | "style" | "ref"> &
    StepperItemProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    step,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const initial = $derived.by((): StepperState => ({
    active: 0,
    total: 0,
    reached: 0,
    linear: false,
  }));
  const stepper = hasContext(StepperStateKey)
    ? getContext<(typeof StepperStateKey)["__value"]>(StepperStateKey)
    : refObject(() => initial);
  const state = $derived(stepState(step, stepper.value.active));

  setContext(
    StepperItemStepKey,
    untrack(() => step),
  );

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  class={["stepper-item flex min-w-0 items-center gap-3 [&>:not([data-stepper-trigger])]:min-w-0", className]}
  data-stepper-item="true"
  data-step={step}
  data-state={state}
  aria-current={state === "active" ? "step" : undefined}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
