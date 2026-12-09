<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { Tick02Icon } from "../icon/icons";

  export interface CheckboxProps {
    disabled?: boolean;
    required?: boolean;
    name?: string;
    /** Submitted with the form when checked (default "on", as the browser does). */
    value?: string;
  }

  const inputClasses = [
    "peer size-4 shrink-0 appearance-none rounded-sm border border-border bg-background",
    "cursor-pointer transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "checked:bg-primary checked:border-primary",
    "aria-invalid:border-destructive",
  ].join(" ");
</script>

<script lang="ts">
  import { scopeAttributes } from "../_unframework/scopeAttributes";
  import HugeIcon from "../icon/HugeIcon.svelte";
  import type { ClassValue, HTMLInputAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLInputAttributes,
    "disabled" | "required" | "name" | "value" | "checked" | "children" | "class" | "style" | "ref"
  > &
    CheckboxProps & {
      checked?: boolean;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["span"] | null;
    };

  let {
    disabled = false,
    required = false,
    name,
    value = "on",
    checked = $bindable(false),
    class: className,
    style,
    ref = $bindable(null),
    ...rest
  }: Props = $props();

  /** What the consumer passes, but the scope attributes the root keeps. */
  function restAttributes(props: object): Record<string, unknown> {
    return Object.fromEntries(
      Object.entries(props).filter(([name]) => !name.startsWith("data-uf-")),
    );
  }
</script>

<span
  class="relative inline-flex items-center justify-center"
  bind:this={ref}
  {...scopeAttributes(rest)}
>
  <input
    type="checkbox"
    {name}
    {...{ value: value }}
    {disabled}
    {required}
    class={[inputClasses, className]}
    bind:checked
    {style}
    {...restAttributes(rest)}
  /><HugeIcon
    icon={Tick02Icon}
    class="pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity"
  />
</span>
