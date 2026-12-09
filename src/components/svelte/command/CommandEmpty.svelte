<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { type CommandState, CommandStateKey } from "./Command.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const empty = $derived.by((): CommandState => ({ query: "", active: "", matches: 1 }));
  const state = hasContext(CommandStateKey)
    ? getContext<(typeof CommandStateKey)["__value"]>(CommandStateKey)
    : refObject(() => empty);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  class={["py-6 text-center text-sm text-muted-foreground", state.value.matches > 0 ? "hidden" : null, className]}
  data-command-empty="true"
  {style}
  bind:this={ref}
  {...attributes}
>
  {#if children}{@render children()}{:else}No results found.{/if}
</div>
