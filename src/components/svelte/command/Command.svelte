<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { clickTarget, ownTarget } from "../lib/dom";
  import { itemByValue, selectableItems, stepActive } from "./match";

  export interface CommandState {
    /** What the CommandInput holds. */
    query: string;
    /** The highlighted item's value. */
    active: string;
    /** How many items match the query. */
    matches: number;
  }

  const scope = "[data-command]";

  export const CommandStateKey = Symbol("astroaccess.command.state") as symbol & {
    readonly __value: { readonly value: CommandState };
  };
  export const CommandIdKey = Symbol("astroaccess.command.id") as symbol & {
    readonly __value: string;
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "onselect" | "children" | "class" | "style" | "ref"
  > & {
    onselect?: (value: string) => void;
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let {
    onselect,
    children,
    class: className,
    style,
    ref = $bindable(null),
    oninput,
    onclick,
    onmouseover,
    onfocusin,
    onkeydown,
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let query = $state("");
  let active = $state("");
  let matches = $state(0);
  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const state = $derived.by((): CommandState => ({
    query: query,
    active: active,
    matches: matches,
  }));

  setContext(
    CommandStateKey,
    refObject(() => state),
  );

  setContext(CommandIdKey, id);

  function refresh() {
    const items = selectableItems(root);
    matches = items.length;
    if (!items.some((item) => item.dataset["value"] === active))
      active = items[0]?.dataset["value"] ?? "";
  }

  onMount(() => {
    refresh();
  });

  let previousQuery = untrack(() => query);
  $effect(() => {
    if (Object.is(query, previousQuery)) return;
    previousQuery = query;
    untrack(() => {
      refresh();
    });
  });

  function onInput(event: Event) {
    const target = event.target;
    if (
      target instanceof HTMLInputElement &&
      ownTarget(target, event.currentTarget, "[data-command-input]", scope)
    ) {
      query = target.value;
    }
  }

  function onClick(event: MouseEvent) {
    const item = ownTarget(event.target, event.currentTarget, "[data-command-item]", scope);
    const value = item?.dataset["value"];
    if (value === undefined || item?.dataset["disabled"] === "true") return;
    active = value;
    onselect?.(value);
  }

  function onPoint(target: EventTarget | null, self: EventTarget | null) {
    const value = ownTarget(target, self, "[data-command-item]", scope)?.dataset["value"];
    if (value !== undefined) active = value;
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      active = stepActive(root, active, event.key === "ArrowDown" ? 1 : -1) ?? active;
    } else if (event.key === "Enter") {
      clickTarget(itemByValue(root, active));
    }
  }

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  role="presentation"
  class={["flex h-full w-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground", className]}
  data-command="true"
  oninput={(event) => {
    onInput(event);
    oninput?.(event);
  }}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  onmouseover={(event) => {
    onPoint(event.target, event.currentTarget);
    onmouseover?.(event);
  }}
  onfocusin={(event) => {
    onPoint(event.target, event.currentTarget);
    onfocusin?.(event);
  }}
  onkeydown={(event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter") event.preventDefault();
    onKeydown(event);
    onkeydown?.(event);
  }}
  {style}
  {...attributes}
>{@render children?.()}</div>
