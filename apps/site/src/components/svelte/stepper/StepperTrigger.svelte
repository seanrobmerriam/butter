<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { Link02Icon } from "../icon/icons";
  import type { StepperState } from "./Stepper.svelte";
  import { stepLabel, stepState } from "./steps";

  export interface StepperTriggerProps {
    /** Renders the trigger as a link. */
    href?: string;
  }
</script>

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { StepperStateKey } from "./Stepper.svelte";
  import { StepperItemStepKey } from "./StepperItem.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type {
    ClassValue,
    DOMAttributes,
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from "svelte/elements";

  type Props = Omit<
    HTMLAnchorAttributes & HTMLButtonAttributes,
    | "href"
    | "children"
    | "class"
    | "style"
    | "ref"
    | keyof DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
  > &
    Omit<DOMAttributes<HTMLElementTagNameMap["a" | "button"]>, "children"> &
    StepperTriggerProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["a" | "button"] | null;
    };

  let {
    href,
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
  const step = hasContext(StepperItemStepKey)
    ? getContext<(typeof StepperItemStepKey)["__value"]>(StepperItemStepKey)
    : 0;
  const state = $derived(stepState(step, stepper.value.active));
  const locked = $derived(stepper.value.linear && step > stepper.value.reached);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<svelte:element
  this={href ? "a" : "button"}
  href={(href ? "a" : "button") === "a" ? href : undefined}
  type={href ? undefined : "button"}
  data-stepper-trigger="true"
  aria-label={stepLabel(step, stepper.value.total, state)}
  aria-disabled={locked ? "true" : undefined}
  class={["group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&]:bg-primary [[data-state=completed]_&]:text-primary-foreground [[data-state=active]_&]:bg-primary [[data-state=active]_&]:text-primary-foreground [[data-state=upcoming]_&]:bg-muted [[data-state=upcoming]_&]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50", className]}
  {style}
  bind:this={ref}
  {...attributes}
>
  {#if href}<span class="transition-opacity group-hover:opacity-0">{@render children?.()}</span><HugeIcon
    icon={Link02Icon}
    class="absolute size-4 opacity-0 transition-opacity group-hover:opacity-100"
  />{:else}{@render children?.()}{/if}
</svelte:element>
