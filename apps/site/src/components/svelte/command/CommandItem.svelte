<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { CommandState } from "./Command.svelte";
  import { itemId, matchesQuery } from "./match";

  export interface CommandItemProps {
    /** What the Command's `select` reports, and what the query matches. */
    value: string;
    /** More words the query matches. */
    keywords?: string[];
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import { CommandIdKey, CommandStateKey } from "./Command.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "value" | "keywords" | "disabled" | "children" | "class" | "style" | "ref"
  > &
    CommandItemProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    value,
    keywords = [],
    disabled = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const empty = $derived.by((): CommandState => ({ query: "", active: "", matches: 0 }));
  const state = hasContext(CommandStateKey)
    ? getContext<(typeof CommandStateKey)["__value"]>(CommandStateKey)
    : refObject(() => empty);
  const base = hasContext(CommandIdKey)
    ? getContext<(typeof CommandIdKey)["__value"]>(CommandIdKey)
    : "";
  const shown = $derived(matchesQuery(state.value.query, [value, ...keywords]));
  const selected = $derived(state.value.active === value);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  id={itemId(base, value)}
  class={["relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none", "hover:bg-accent hover:text-accent-foreground", "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground", "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50", shown ? null : "hidden", className]}
  data-command-item="true"
  data-value={value}
  data-selected={selected ? "true" : "false"}
  data-disabled={disabled ? "true" : undefined}
  role="option"
  aria-selected={selected ? "true" : "false"}
  aria-disabled={disabled ? "true" : undefined}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
