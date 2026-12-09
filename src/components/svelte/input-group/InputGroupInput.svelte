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
  import { scopeAttributes } from "../_unframework/scopeAttributes";
  import { untrack } from "svelte";

  type Props = InputGroupInputProps & { value?: string; numberValue?: number };

  let {
    type = "text",
    placeholder,
    disabled = false,
    required = false,
    name,
    value = $bindable(""),
    numberValue = $bindable(),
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
    class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    {placeholder}
    {disabled}
    {required}
    {name}
    data-slot="input-group-control"
    {...numberValueField} {@attach modelText(() => numberValue, (value) => (numberValue = value), { number: true })}
    {...scopeAttributes(attributes)}
  />
{:else}
  <input
    type={textType}
    class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    {placeholder}
    {disabled}
    {required}
    {name}
    data-slot="input-group-control"
    bind:value
    {...scopeAttributes(attributes)}
  />
{/if}
