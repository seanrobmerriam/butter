<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { FileUploadOptions } from "./FileUpload.svelte";

  export interface FileUploadInputProps {
    name?: string;
  }
</script>

<script lang="ts">
  import { FileUploadOptionsKey } from "./FileUpload.svelte";
  import { getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLInputAttributes } from "svelte/elements";

  type Props = Omit<HTMLInputAttributes, "name" | "children" | "class" | "style" | "ref"> &
    FileUploadInputProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["input"] | null;
    };

  let { name, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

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

<input
  type="file"
  {name}
  multiple={options.value?.multiple ?? false}
  accept={options.value?.accept || undefined}
  disabled={options.value?.disabled ?? false}
  class={["sr-only", className]}
  tabindex="-1"
  data-file-upload-input="true"
  {style}
  bind:this={ref}
  {...attributes}
/>
