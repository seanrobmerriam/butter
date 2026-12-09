<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { MenubarActiveKey } from "./Menubar.svelte";
  import { MenubarMenuIdKey } from "./MenubarMenu.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<HTMLButtonAttributes, "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["button"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const none = $derived.by((): string | null => null);
  const active = hasContext(MenubarActiveKey)
    ? getContext<(typeof MenubarActiveKey)["__value"]>(MenubarActiveKey)
    : refObject(() => none);
  const menu = hasContext(MenubarMenuIdKey)
    ? getContext<(typeof MenubarMenuIdKey)["__value"]>(MenubarMenuIdKey)
    : "";
  const open = $derived(active.value !== null && active.value === menu);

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
  class={["flex cursor-pointer select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground", className]}
  data-menubar-trigger="true"
  data-menu-id={menu}
  data-state={open ? "open" : "closed"}
  aria-haspopup="menu"
  aria-expanded={open ? "true" : "false"}
  aria-controls={`${menu}-content`}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</button>
