<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface FileUploadInputProps {
    name?: string;
  }
</script>

<script lang="ts">
  import { FileUploadOptionsKey } from "./FileUpload.svelte";
  import { getContext } from "svelte";
  import type { ClassValue, HTMLInputAttributes } from "svelte/elements";

  type Props = Omit<HTMLInputAttributes, "name" | "children" | "class" | "style" | "ref"> &
    FileUploadInputProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["input"] | null;
    };

  let { name, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const options = getContext<(typeof FileUploadOptionsKey)["__value"] | undefined>(
    FileUploadOptionsKey,
  );
</script>

<input
  type="file"
  {name}
  multiple={options?.multiple ?? false}
  accept={options?.accept || undefined}
  disabled={options?.disabled ?? false}
  class={["sr-only", className]}
  tabindex="-1"
  data-file-upload-input="true"
  {style}
  bind:this={ref}
  {...attributes}
/>
