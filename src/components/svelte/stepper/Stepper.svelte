<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownParts, ownTarget } from "../lib/dom";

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

  const scope = "[data-stepper]";

  export const StepperStateKey = Symbol("astroaccess.stepper.state") as symbol & {
    readonly __value: { readonly value: StepperState };
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "orientation" | "linear" | "step" | "children" | "class" | "style" | "ref"
  > &
    StepperProps & {
      step?: number;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    orientation = "horizontal",
    linear = false,
    step = $bindable(0),
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let total = $state(0);
  let reached = $state.raw(untrack(() => step));
  const state = $derived.by((): StepperState => ({
    active: step,
    total: total,
    reached: reached,
    linear,
  }));

  setContext(
    StepperStateKey,
    refObject(() => state),
  );

  onMount(() => {
    total = ownParts(root, "[data-stepper-item]", scope).length;
  });

  let previousStep = untrack(() => step);
  $effect.pre(() => {
    const next = step;
    if (Object.is(next, previousStep)) return;
    previousStep = next;
    untrack(() => {
      reached = Math.max(reached, next);
    });
  });

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-stepper-trigger]", scope);
    const item = trigger?.closest<HTMLElement>("[data-stepper-item]");
    const next = Number(item?.dataset["step"] ?? "-1");
    if (next < 0 || (linear && next > reached)) return;
    step = next;
  }

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  class={["stepper flex", orientation === "horizontal" ? "w-full flex-row items-center" : "flex-col", className]}
  data-stepper="true"
  data-orientation={orientation}
  data-active-step={step}
  data-linear={linear ? "true" : undefined}
  aria-label="Progress"
  {style}
  {...attributes}
>
  <nav
    role="presentation"
    class="contents"
    onclick={(event) => onClick(event)}
  >{@render children?.()}</nav>
</div>
