<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { atLimit, stepValue } from "./step";

  export interface NumberInputProps {
    name?: string;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
  }

  const buttonClasses =
    "flex w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";
</script>

<script lang="ts">
  import { modelText } from "../_unframework/modelText.svelte";
  import { untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "name" | "min" | "max" | "step" | "disabled" | "value" | "children" | "class" | "style" | "ref"
  > &
    NumberInputProps & {
      value?: number;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    name,
    min,
    max,
    step = 1,
    disabled = false,
    value = $bindable(),
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const atMin = $derived(atLimit(value, min, -1));
  const atMax = $derived(atLimit(value, max, 1));

  function stepBy(direction: 1 | -1) {
    value = stepValue(value, direction * step, min, max);
  }

  const valueField = { value: untrack(() => value) };
</script>

<div
  class={["flex h-9 w-fit items-stretch overflow-hidden rounded-md border border-input", "transition duration-300 ease-in-out", "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5", disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null, className]}
  data-number-input="true"
  {style}
  bind:this={ref}
  {...attributes}
>
  <button
    type="button"
    aria-label="Decrease"
    tabindex="-1"
    class={[buttonClasses, "border-r border-input"]}
    disabled={disabled || atMin}
    data-number-input-decrement="true"
    onclick={() => stepBy(-1)}
  >
    <svg
      class="size-3.5"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M5 12h14" />
    </svg>
  </button
  ><input
    type="number"
    class="w-16 bg-transparent text-center text-sm outline-none [appearance:textfield] [&amp;::-webkit-inner-spin-button]:appearance-none [&amp;::-webkit-outer-spin-button]:appearance-none"
    {name}
    {min}
    {max}
    {step}
    {disabled}
    data-number-input-field="true"
    {...valueField} {@attach modelText(() => value, (value) => (value = value), { number: true })}
  /><button
    type="button"
    aria-label="Increase"
    tabindex="-1"
    class={[buttonClasses, "border-l border-input"]}
    disabled={disabled || atMax}
    data-number-input-increment="true"
    onclick={() => stepBy(1)}
  >
    <svg
      class="size-3.5"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  </button>
</div>
