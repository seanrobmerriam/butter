<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { FieldIdsKey, FieldInvalidKey } from "./Field.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["p"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["p"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const ids = getContext<(typeof FieldIdsKey)["__value"] | undefined>(FieldIdsKey);
  const valid = $derived(false);
  const invalid = hasContext(FieldInvalidKey)
    ? getContext<(typeof FieldInvalidKey)["__value"]>(FieldInvalidKey)
    : refObject(() => valid);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<p
  id={ids?.error}
  class={["text-sm font-medium text-destructive", invalid.value ? null : "hidden", className]}
  data-field-error="true"
  role="alert"
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</p>
