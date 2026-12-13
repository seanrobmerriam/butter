<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type InputType = "text" | "email" | "password" | "search" | "tel" | "url" | "number";

  export interface InputProps {
    type?: InputType;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
  }

  const classes = [
    "block w-full h-9 px-4 py-2 text-sm leading-tight align-middle",
    "bg-transparent border border-input rounded-md",
    "placeholder:text-muted-foreground",
    "transition duration-300 ease-in-out",
    "focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/5 focus:outline-none",
    "aria-invalid:border-destructive focus:aria-invalid:border-destructive focus:aria-invalid:ring-destructive/10",
    "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
  ].join(" ");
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
    class={[classes, className]}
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
    class={[classes, className]}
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
