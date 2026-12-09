<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { addTag } from "./tags";

  export interface TagsInputProps {
    /** Form field name — a hidden input carries each tag. */
    name?: string;
    /** Initial tags, when `v-model:value` isn't bound. */
    defaultValue?: string[];
    placeholder?: string;
    /** Maximum number of tags */
    max?: number;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "name"
    | "defaultValue"
    | "placeholder"
    | "max"
    | "disabled"
    | "value"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    TagsInputProps & {
      value?: string[];
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    name,
    defaultValue = [],
    placeholder = "Add tag…",
    max,
    disabled = false,
    value = $bindable(),
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();

  let draft = $state("");
  let field: HTMLInputElement | null = null;
  const tags = $derived(value ?? defaultValue);
  const full = $derived(max !== undefined && tags.length >= max);

  function commit() {
    const next = addTag(tags, draft, max);
    if (next !== tags) value = next;
    draft = "";
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === ",") commit();
    else if (event.key === "Backspace" && draft === "" && tags.length > 0)
      value = tags.slice(0, -1);
  }

  function remove(index: number) {
    value = tags.filter((_, i) => i !== index);
    field?.focus();
  }
</script>

<div
  role="presentation"
  class={["flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent px-2 py-1.5 text-sm", "transition duration-300 ease-in-out", "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5", "aria-invalid:border-destructive", disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null, className]}
  data-tags-input="true"
  onclick={(event) => {
    field?.focus();
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>
  {#each tags as tag, index (tag)}
    <span
      class="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
      data-tags-input-tag="true"
    >
      <span>{tag}</span
      ><button
        type="button"
        class="inline-flex items-center justify-center rounded-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Remove ${tag}`}
        onclick={() => remove(index)}
      >
        <svg
          class="size-3"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button
      >{#if name}
        <input type="hidden" {name} {...{ value: tag }} />
      {/if}
    </span>
  {/each}<input
    bind:this={field}
    type="text"
    class="min-w-24 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
    placeholder={full ? "" : placeholder}
    disabled={disabled || full}
    data-tags-input-field="true"
    bind:value={draft}
    onkeydown={(event) => {
    	if (event.key === "Enter" || event.key === ",") event.preventDefault();
    	onKeydown(event);
    }}
    onblur={() => commit()}
  />
</div>
