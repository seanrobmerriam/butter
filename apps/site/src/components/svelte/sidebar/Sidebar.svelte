<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { SIDEBAR_TOGGLE, isMobileViewport, readSidebarState, writeSidebarState } from "./toggle";

  export interface SidebarProps {
    side?: "left" | "right";
    /**
     * true: collapses off-canvas (width 0). "icon": collapses to a 3rem icon
     * rail on desktop (labels hidden). false: cannot collapse.
     */
    collapsible?: boolean | "icon";
    /** Open at first, when `v-model:open` isn't bound. */
    defaultOpen?: boolean;
    /**
     * localStorage key. When set, the open/collapsed state survives page
     * loads (desktop only; mobile always starts closed).
     */
    persist?: string;
  }
</script>

<script lang="ts">
  import { type Snippet, onMount, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";
  import "./Sidebar.uf.tsx.css";

  type Props = Omit<
    SvelteHTMLElements["aside"],
    "side" | "collapsible" | "defaultOpen" | "persist" | "open" | "children" | "class" | "style"
  > &
    SidebarProps & { open?: boolean; children?: Snippet; class?: ClassValue; style?: string };

  let {
    side = "left",
    collapsible = true,
    defaultOpen = true,
    persist,
    open = $bindable(),
    children,
    class: className,
    style,
    ...rest
  }: Props = $props();

  let panel: HTMLElement | null = null;
  let mobile = $state(false);
  const isOpen = $derived(open ?? defaultOpen);

  function toggle() {
    open = !isOpen;
  }

  function onResize() {
    const next = isMobileViewport();
    // On mobile, the sidebar starts closed
    if (next && !mobile && isOpen) open = false;
    mobile = next;
  }

  onMount(() => {
    onResize();
    // Restore persisted state (desktop only; mobile always starts closed)
    const stored = persist && !mobile ? readSidebarState(persist) : null;
    if (stored !== null) open = stored;
    window.addEventListener("resize", onResize);
    panel?.addEventListener(SIDEBAR_TOGGLE, toggle);
  });

  onMount(() => () => {
    window.removeEventListener("resize", onResize);
  });

  let previousIsOpen = untrack(() => isOpen);
  $effect.pre(() => {
    const value = isOpen;
    if (Object.is(value, previousIsOpen)) return;
    previousIsOpen = value;
    untrack(() => {
      if (persist && !mobile) writeSidebarState(persist, value);
    });
  });

  /** What the consumer passes, but the scope attributes the root keeps. */
  function restAttributes(props: object): Record<string, unknown> {
    return Object.fromEntries(
      Object.entries(props).filter(([name]) => !name.startsWith("data-uf-")),
    );
  }
</script>

{#if mobile && isOpen}
  <div
    class="fixed inset-0 z-40 bg-black/50"
    aria-hidden="true"
    data-sidebar-backdrop="true"
    onclick={() => (open = false)}
    data-uf-4b96b208=""
  ></div>
{/if}<aside
  bind:this={panel}
  class={["sidebar flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-sidebar-border", side === "left" ? "border-r" : "border-l", className]}
  data-sidebar="true"
  data-side={side}
  data-state={isOpen ? "open" : "closed"}
  data-collapsible={collapsible === "icon" ? "icon" : collapsible ? "true" : "false"}
  data-mobile={mobile ? "true" : "false"}
  {style}
  {...restAttributes(rest)}
  data-uf-4b96b208=""
>{@render children?.()}</aside>
