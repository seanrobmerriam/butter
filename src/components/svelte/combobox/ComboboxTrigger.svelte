<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ArrowDown01Icon, Cancel01Icon } from "../icon/icons";

  export interface ComboboxTriggerProps {
    /** The chosen option's label, or the placeholder. */
    label?: string;
    disabled?: boolean;
    /** Shows a clear button, which emits `clear`. */
    clearable?: boolean;
    /** Styles it as a control inside an InputGroup. */
    inputGroupControl?: boolean;
  }
</script>

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "label"
    | "disabled"
    | "clearable"
    | "inputGroupControl"
    | "onclear"
    | "rightIcon"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    ComboboxTriggerProps & {
      onclear?: () => void;
      rightIcon?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    label = "Select an option",
    disabled = false,
    clearable = false,
    inputGroupControl = false,
    onclear,
    rightIcon,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<div class={["relative w-full", className]} {style} bind:this={ref} {...attributes}>
  <button
    type="button"
    class={["flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm", "border-input focus:ring-ring", "ring-offset-background placeholder:text-muted-foreground", "focus:outline-none focus:ring-2 focus:ring-offset-2", "disabled:cursor-not-allowed disabled:opacity-50", inputGroupControl ? "rounded-none border-0 bg-transparent px-3 focus:ring-0 focus:ring-offset-0" : null]}
    data-popover-trigger="true"
    data-combobox-trigger="true"
    data-slot={inputGroupControl ? "input-group-control" : undefined}
    aria-haspopup="listbox"
    {disabled}
  >
    <span class="truncate text-left" data-combobox-value="true">{label}</span
    >{#if rightIcon}{@render rightIcon()}{:else}<HugeIcon
      icon={ArrowDown01Icon}
      size="sm"
      class="text-muted-foreground"
    />{/if}
  </button
  >{#if clearable && !disabled}
    <span class="absolute right-8 top-1/2 flex -translate-y-1/2 items-center">
      <button
        type="button"
        class="inline-flex items-center justify-center rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
        data-combobox-clear="true"
        aria-label="Clear selection"
        onclick={() => onclear?.()}
      >
        <HugeIcon icon={Cancel01Icon} size="sm" />
      </button>
    </span>
  {/if}
</div>
