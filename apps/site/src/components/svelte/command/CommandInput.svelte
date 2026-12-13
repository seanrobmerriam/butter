<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { Search01Icon } from "../icon/icons";
  import type { CommandState } from "./Command.svelte";
  import { itemId } from "./match";

  export interface CommandInputProps {
    placeholder?: string;
  }
</script>

<script lang="ts">
  import { scopeAttributes } from "../_unframework/scopeAttributes";
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { CommandIdKey, CommandStateKey } from "./Command.svelte";
  import { getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLInputAttributes } from "svelte/elements";

  type Props = Omit<HTMLInputAttributes, "placeholder" | "children" | "class" | "style" | "ref"> &
    CommandInputProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    placeholder = "Search...",
    class: className,
    style,
    ref = $bindable(null),
    ...rest
  }: Props = $props();

  const empty = $derived.by((): CommandState => ({ query: "", active: "", matches: 0 }));
  const state = hasContext(CommandStateKey)
    ? getContext<(typeof CommandStateKey)["__value"]>(CommandStateKey)
    : refObject(() => empty);
  const base = hasContext(CommandIdKey)
    ? getContext<(typeof CommandIdKey)["__value"]>(CommandIdKey)
    : "";

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }

  /** What the consumer passes, but the scope attributes the root keeps. */
  function restAttributes(props: object): Record<string, unknown> {
    return Object.fromEntries(
      Object.entries(props).filter(([name]) => !name.startsWith("data-uf-")),
    );
  }
</script>

<div class="flex items-center gap-2 border-b px-3" bind:this={ref} {...scopeAttributes(rest)}>
  <HugeIcon icon={Search01Icon} class="size-4 shrink-0 text-muted-foreground"
  /><input
    type="text"
    data-command-input="true"
    role="combobox"
    aria-expanded="true"
    aria-autocomplete="list"
    aria-haspopup="listbox"
    aria-controls={`${base}-list`}
    aria-activedescendant={state.value.active ? itemId(base, state.value.active) : undefined}
    autocomplete="off"
    autocorrect="off"
    spellcheck="false"
    class={["flex h-10 w-full border-0 bg-transparent text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className]}
    {placeholder}
    {style}
    {...restAttributes(rest)}
  />
</div>
