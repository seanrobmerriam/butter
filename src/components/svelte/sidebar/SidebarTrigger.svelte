<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { PanelLeftIcon } from "../icon/icons";
  import { requestSidebarToggle } from "./toggle";

  export interface SidebarTriggerProps {
    /** The id of the sidebar it toggles; without it, the nearest one. */
    target?: string;
  }
</script>

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<HTMLButtonAttributes, "target" | "children" | "class" | "style" | "ref"> &
    SidebarTriggerProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    target,
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();
</script>

<button
  type="button"
  class={["inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className]}
  data-sidebar-trigger="true"
  aria-label="Toggle sidebar"
  aria-controls={target}
  onclick={(event) => {
    requestSidebarToggle(event.currentTarget, target);
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>
  {#if children}{@render children()}{:else}<HugeIcon icon={PanelLeftIcon} class="size-4" />{/if}
</button>
