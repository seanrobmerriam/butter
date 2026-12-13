<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { StepperState } from "./Stepper.svelte";

  export interface StepperSeparatorProps {
    /** The step this separator follows; it shows completed once that step is done. */
    step?: number;
  }
</script>

<script lang="ts">
  import { StepperStateKey } from "./Stepper.svelte";
  import { getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "step" | "children" | "class" | "style" | "ref"> &
    StepperSeparatorProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let { step, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const initial = $derived.by((): StepperState => ({
    active: 0,
    total: 0,
    reached: 0,
    linear: false,
  }));
  const stepper = hasContext(StepperStateKey)
    ? getContext<(typeof StepperStateKey)["__value"]>(StepperStateKey)
    : refObject(() => initial);
  const completed = $derived(step !== undefined && step < stepper.value.active);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  class={["rounded-full bg-border data-[state=completed]:bg-primary transition-colors [[data-orientation=horizontal]_&]:h-0.5 [[data-orientation=horizontal]_&]:flex-1 [[data-orientation=horizontal]_&]:min-w-3 [[data-orientation=horizontal]_&]:mx-3 [[data-orientation=vertical]_&]:w-0.5 [[data-orientation=vertical]_&]:h-8 [[data-orientation=vertical]_&]:flex-none [[data-orientation=vertical]_&]:my-1 [[data-orientation=vertical]_&]:ml-[15px]", className]}
  data-stepper-separator="true"
  data-state={completed ? "completed" : "upcoming"}
  aria-hidden="true"
  {style}
  bind:this={ref}
  {...attributes}
></div>
