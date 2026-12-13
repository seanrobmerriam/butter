<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownTarget } from "../lib/dom";
  import type { ToggleSize, ToggleVariant } from "./styles";

  export interface ToggleGroupContext {
    variant: ToggleVariant;
    size: ToggleSize;
    disabled: boolean;
  }

  export interface ToggleGroupProps {
    /** `single` presses at most one item; `multiple` any number. */
    type?: "single" | "multiple";
    variant?: ToggleVariant;
    size?: ToggleSize;
    orientation?: "horizontal" | "vertical";
    disabled?: boolean;
    /** The items pressed at first, when `v-model:value` isn't bound. */
    defaultValue?: string[];
  }

  const joined = {
    horizontal:
      "flex-row items-center [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-r-none [&>*:last-child:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:-ml-px",
    vertical:
      "flex-col items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-b-none [&>*:last-child:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:-mt-px",
  };
  const scope = "[data-toggle-group]";

  export const ToggleGroupValueKey = Symbol("astroaccess.toggle-group.value") as symbol & {
    readonly __value: { readonly value: string[] };
  };
  export const ToggleGroupContextKey = Symbol("astroaccess.toggle-group.context") as symbol & {
    readonly __value: { readonly value: ToggleGroupContext | undefined };
  };
</script>

<script lang="ts">
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "type"
    | "variant"
    | "size"
    | "orientation"
    | "disabled"
    | "defaultValue"
    | "value"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    ToggleGroupProps & {
      value?: string[];
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    type = "single",
    variant = "default",
    size = "default",
    orientation = "horizontal",
    disabled = false,
    defaultValue = [],
    value = $bindable(),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    ...attributes
  }: Props = $props();

  const pressed = $derived(value ?? defaultValue);

  setContext(
    ToggleGroupValueKey,
    refObject(() => pressed),
  );

  const context = $derived.by((): ToggleGroupContext | undefined => ({ variant, size, disabled }));

  setContext(
    ToggleGroupContextKey,
    refObject(() => context),
  );

  function onClick(event: MouseEvent) {
    const item = ownTarget(event.target, event.currentTarget, "[data-toggle-group-item]", scope);
    const itemValue = item?.dataset["value"];
    if (itemValue === undefined || item?.hasAttribute("disabled")) return;
    const current = pressed;
    if (current.includes(itemValue)) value = current.filter((v) => v !== itemValue);
    else value = type === "single" ? [itemValue] : [...current, itemValue];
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
  role="presentation"
  class={["contents", className]}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>
  <div
    role="group"
    data-toggle-group="true"
    data-type={type}
    data-orientation={orientation}
    data-disabled={disabled ? "true" : undefined}
    class={["inline-flex", joined[orientation]]}
  >{@render children?.()}</div>
</div>
