<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { ToggleGroupContext } from "./ToggleGroup.svelte";
  import {
    type ToggleSize,
    type ToggleVariant,
    toggleBase,
    toggleSizes,
    toggleVariants,
  } from "./styles";

  export interface ToggleGroupItemProps {
    value: string;
    /** Defaults to the group's. */
    variant?: ToggleVariant;
    /** Defaults to the group's. */
    size?: ToggleSize;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import { ToggleGroupContextKey, ToggleGroupValueKey } from "./ToggleGroup.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLButtonAttributes,
    "value" | "variant" | "size" | "disabled" | "children" | "class" | "style" | "ref"
  > &
    ToggleGroupItemProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    value,
    variant,
    size,
    disabled = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const none = $derived.by((): string[] => []);
  const pressedValues = hasContext(ToggleGroupValueKey)
    ? getContext<(typeof ToggleGroupValueKey)["__value"]>(ToggleGroupValueKey)
    : refObject(() => none);
  const alone = $derived.by((): ToggleGroupContext | undefined => undefined);
  const group = hasContext(ToggleGroupContextKey)
    ? getContext<(typeof ToggleGroupContextKey)["__value"]>(ToggleGroupContextKey)
    : refObject(() => alone);
  const pressed = $derived(pressedValues.value.includes(value));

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
  data-toggle-group-item="true"
  data-value={value}
  data-state={pressed ? "on" : "off"}
  aria-pressed={pressed ? "true" : "false"}
  disabled={disabled || (group.value?.disabled ?? false)}
  class={[toggleBase, toggleVariants[variant ?? group.value?.variant ?? "default"], toggleSizes[size ?? group.value?.size ?? "default"], "rounded-md", className]}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</button>
