<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface RadioGroupContext {
    name: string;
    disabled: boolean;
  }

  export interface RadioGroupProps {
    name: string;
    /** The option checked at first, when `v-model:value` isn't bound. */
    defaultValue?: string;
    disabled?: boolean;
    required?: boolean;
    orientation?: "horizontal" | "vertical";
  }

  export const RadioGroupValueKey = Symbol("astroaccess.radio-group.value") as symbol & {
    readonly __value: { readonly value: string };
  };
  export const RadioGroupContextKey = Symbol("astroaccess.radio-group.context") as symbol & {
    readonly __value: { readonly value: RadioGroupContext | undefined };
  };
</script>

<script lang="ts">
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "name"
    | "defaultValue"
    | "disabled"
    | "required"
    | "orientation"
    | "value"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    RadioGroupProps & {
      value?: string;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    name,
    defaultValue = "",
    disabled = false,
    required = false,
    orientation = "vertical",
    value = $bindable(),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onchange,
    ...attributes
  }: Props = $props();

  const checked = $derived(value ?? defaultValue);

  setContext(
    RadioGroupValueKey,
    refObject(() => checked),
  );

  const context = $derived.by((): RadioGroupContext | undefined => ({ name, disabled }));

  setContext(
    RadioGroupContextKey,
    refObject(() => context),
  );

  function onChange(event: Event) {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.type === "radio" && target.name === name)
      value = target.value;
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
  role="radiogroup"
  aria-required={required ? "true" : "false"}
  aria-orientation={orientation}
  data-radio-group="true"
  data-disabled={disabled ? "true" : undefined}
  class={["grid gap-2", orientation === "horizontal" ? "grid-flow-col auto-cols-max" : null, className]}
  onchange={(event) => {
    onChange(event);
    onchange?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
