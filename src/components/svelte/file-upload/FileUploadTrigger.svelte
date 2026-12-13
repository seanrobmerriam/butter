<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<HTMLButtonAttributes, "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["button"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const alone = $derived.by((): FileUploadOptions | undefined => undefined);
  const options = hasContext(FileUploadOptionsKey)
    ? getContext<(typeof FileUploadOptionsKey)["__value"]>(FileUploadOptionsKey)
    : refObject(() => alone);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<button
  type="button"
  disabled={options.value?.disabled ?? false}
  class={["inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", className]}
  data-file-upload-trigger="true"
  {style}
  bind:this={ref}
  {...attributes}
>
  {#if children}{@render children()}{:else}Choose File{/if}
</button>
