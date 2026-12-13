<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export type InputGroupInputType =
    | "text"
    | "email"
    | "password"
    | "search"
    | "tel"
    | "url"
    | "number";

  export interface InputGroupInputProps {
    type?: InputGroupInputType;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
  }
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
    InputGroupInputProps & {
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
    class={["flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50", className]}
    {placeholder}
    {disabled}
    {required}
    {name}
    data-slot="input-group-control"
    {...numberValueField} {@attach modelText(() => numberValue, (value) => (numberValue = value), { number: true })}
    {style}
    bind:this={ref}
    {...attributes}
  />
{:else}
  <input
    type={textType}
    class={["flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50", className]}
    {placeholder}
    {disabled}
    {required}
    {name}
    data-slot="input-group-control"
    bind:value
    {style}
    bind:this={ref}
    {...attributes}
  />
{/if}
