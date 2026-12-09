<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface SelectOptionData {
    value: string;
    label: string;
  }

  export interface SelectGroupData {
    label: string;
    options: SelectOptionData[];
  }

  export interface SelectProps {
    /** Options outside any group. They come before the groups. */
    options?: SelectOptionData[];
    /** Options in an <optgroup> each. */
    groups?: SelectGroupData[];
    name?: string;
    disabled?: boolean;
    required?: boolean;
    /** Shown, disabled, while no option is chosen. */
    placeholder?: string;
  }

  const classes = [
    "flex h-10 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-sm",
    "ring-offset-background",
    "placeholder:text-muted-foreground",
    "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    "aria-invalid:border-destructive aria-invalid:focus:ring-destructive",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "[&>span]:line-clamp-1",
  ].join(" ");
</script>

<script lang="ts">
  import type { ClassValue, HTMLSelectAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLSelectAttributes,
    | "options"
    | "groups"
    | "name"
    | "disabled"
    | "required"
    | "placeholder"
    | "value"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    SelectProps & {
      value?: string;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["select"] | null;
    };

  let {
    options = [],
    groups = [],
    name,
    disabled = false,
    required = false,
    placeholder,
    value = $bindable(""),
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<select
  {name}
  {disabled}
  {required}
  class={[classes, className]}
  bind:value
  {style}
  bind:this={ref}
  {...attributes}
>
  {#if placeholder}
    <option value="" disabled>{placeholder}</option>
  {/if}{#each options as option (option.value)}
    <option value={option.value}>{option.label}</option>
  {/each}{#each groups as group (group.label)}
    <optgroup label={group.label}>
      {#each group.options as option (option.value)}
        <option value={option.value}>{option.label}</option>
      {/each}
    </optgroup>
  {/each}
</select>
