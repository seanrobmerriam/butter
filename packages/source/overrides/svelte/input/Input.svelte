<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type InputType = "text" | "email" | "password" | "search" | "tel" | "url" | "number";
  export type InputSize = "xs" | "sm" | "default" | "lg" | "xl";

  export interface InputProps {
    type?: InputType;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    /** Height, padding and text size, matching Button's. */
    size?: InputSize;
  }

  const classes = [
    "block w-full py-1 leading-tight align-middle",
    "bg-transparent border border-input rounded-md",
    "placeholder:text-muted-foreground",
    "transition-[color,border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
    "focus:z-10 focus:border-ring focus:ring-[3px] focus:ring-ring/30 focus:outline-none",
    "aria-invalid:border-destructive-foreground focus:aria-invalid:border-destructive-foreground focus:aria-invalid:ring-destructive-foreground/20",
    "file:border-0 file:bg-transparent file:font-medium file:text-foreground",
    "disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
  ].join(" ");

  const sizeStyles: Record<InputSize, string> = {
    xs: "h-7 px-2.5 text-xs",
    sm: "h-8 px-3 text-sm",
    default: "h-9 px-4 text-sm",
    lg: "h-10 px-4 text-base",
    xl: "h-11 px-5 text-base",
  };
</script>

<script lang="ts">
  import { modelText } from "../_unframework/modelText.svelte";
  import { untrack } from "svelte";
  import type { ClassValue, HTMLInputAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLInputAttributes,
    | "type"
    | "placeholder"
    | "disabled"
    | "required"
    | "name"
    | "size"
    | "value"
    | "children"
    | "class"
    | "style"
  > &
    InputProps & {
      value?: string;
      numberValue?: number;
      class?: ClassValue;
      style?: string;
      ref?: HTMLInputElement | null;
    };

  let {
    type = "text",
    placeholder,
    disabled = false,
    required = false,
    name,
    size = "default",
    value = $bindable(""),
    numberValue = $bindable(),
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const textType = $derived.by((): "text" | "email" | "password" | "search" | "tel" | "url" => {
    const current = type;
    return current === "number" ? "text" : current;
  });

  const numberValueField = { value: untrack(() => numberValue) };
</script>

{#if type === "number"}
  <input
    type="number"
    class={[classes, sizeStyles[size], className]}
    data-slot="input"
    data-size={size}
    {placeholder}
    {disabled}
    {required}
    {name}
    {...numberValueField} {@attach modelText(() => numberValue, (value) => (numberValue = value), { number: true })}
    {style}
    bind:this={ref}
    {...attributes}
  />
{:else}
  <input
    type={textType}
    class={[classes, sizeStyles[size], className]}
    data-slot="input"
    data-size={size}
    {placeholder}
    {disabled}
    {required}
    {name}
    bind:value
    {style}
    bind:this={ref}
    {...attributes}
  />
{/if}
