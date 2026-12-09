<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface SwitchProps {
    /** Submits "on" or "off" under this name with a form. */
    name?: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLButtonAttributes,
    "name" | "disabled" | "checked" | "children" | "class" | "style" | "ref"
  > &
    SwitchProps & {
      checked?: boolean;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    name,
    disabled = false,
    checked = $bindable(false),
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();
</script>

<button
  type="button"
  role="switch"
  aria-checked={checked ? "true" : "false"}
  data-state={checked ? "checked" : "unchecked"}
  {disabled}
  data-switch="true"
  class={["peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className]}
  onclick={(event) => {
    checked = !checked;
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>
  <span
    class="pointer-events-none block size-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
    data-state={checked ? "checked" : "unchecked"}
  ></span
  >{#if name && checked}
    <input type="hidden" {name} value="on" data-switch-input="true" />
  {/if}{#if name && !checked}
    <input type="hidden" {name} value="off" data-switch-input="true" />
  {/if}
</button>
