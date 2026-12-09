<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { CommandState } from "../command/Command.svelte";
  import { itemId, matchesQuery } from "../command/match";
  import { Tick02Icon } from "../icon/icons";

  export interface ComboboxItemProps {
    value: string;
    label?: string;
    description?: string;
    meta?: string;
    disabled?: boolean;
    /** Marks the chosen option with a check. */
    checked?: boolean;
  }
</script>

<script lang="ts">
  import { CommandIdKey, CommandStateKey } from "../command/Command.svelte";
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "value"
    | "label"
    | "description"
    | "meta"
    | "disabled"
    | "checked"
    | "children"
    | "leftIcon"
    | "rightIcon"
    | "class"
    | "style"
    | "ref"
  > &
    ComboboxItemProps & {
      children?: Snippet;
      leftIcon?: Snippet;
      rightIcon?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    value,
    label,
    description,
    meta,
    disabled = false,
    checked = false,
    children,
    leftIcon,
    rightIcon,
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
  const shown = $derived(matchesQuery(state.value.query, [value, label]));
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
  data-combobox-item="true"
  data-value={value}
  data-label={label}
  data-selected={selected ? "true" : "false"}
  data-disabled={disabled ? "true" : undefined}
  role="option"
  aria-selected={checked ? "true" : "false"}
  aria-disabled={disabled ? "true" : undefined}
  {style}
  bind:this={ref}
  {...attributes}
>{@render leftIcon?.()}<div
  class="flex min-w-0 flex-1 flex-col"
>{#if label === undefined}<span class="truncate">{@render children?.()}</span>{:else}<span
  class="truncate"
>{label}</span>{/if}{#if description}<span
  class="truncate text-sm text-muted-foreground"
>{description}</span>{/if}</div>{#if meta}<span class="text-xs text-muted-foreground">{meta}</span>{/if}{@render rightIcon?.()}<HugeIcon
  icon={Tick02Icon}
  size="sm"
  class={["text-current transition-opacity", checked ? "opacity-100" : "opacity-0"]}
/></div>
