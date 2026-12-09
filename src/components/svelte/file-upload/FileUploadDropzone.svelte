<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { Upload01Icon } from "../icon/icons";
  import { clickTarget } from "../lib/dom";
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let {
    children,
    class: className,
    style,
    ref = $bindable(null),
    ondragover,
    ondragleave,
    ondrop,
    onkeydown,
    ...attributes
  }: Props = $props();

  let dragOver = $state(false);
</script>

<div
  role="button"
  tabindex="0"
  class={["flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-muted-foreground/25 px-6 py-8 text-center transition-colors hover:border-muted-foreground/50 hover:bg-muted/50 data-[drag-over=true]:border-primary data-[drag-over=true]:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className]}
  data-file-upload-dropzone="true"
  data-drag-over={dragOver ? "true" : undefined}
  ondragover={(event) => {
    event.preventDefault();
    dragOver = true;
    ondragover?.(event);
  }}
  ondragleave={(event) => {
    dragOver = false;
    ondragleave?.(event);
  }}
  ondrop={(event) => {
    event.preventDefault();
    dragOver = false;
    ondrop?.(event);
  }}
  onkeydown={(event) => {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
    if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
    onkeydown?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>
  {#if children}{@render children()}{:else}<HugeIcon
    icon={Upload01Icon}
    class="size-6 text-muted-foreground"
  /><div
    class="text-sm text-muted-foreground"
  ><span class="font-medium text-foreground">Click to upload</span> or drag and drop</div><p
    class="text-xs text-muted-foreground"
  >SVG, PNG, JPG or GIF</p>{/if}
</div>
