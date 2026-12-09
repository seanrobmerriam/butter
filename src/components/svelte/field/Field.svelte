<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { wireFieldControl } from "./field-control";

  export interface FieldProps {
    /** Marks the field invalid: sets aria-invalid on the control and shows FieldError. */
    invalid?: boolean;
  }

  export interface FieldIds {
    control: string;
    description: string;
    error: string;
  }

  export const FieldIdsKey = Symbol("astroaccess.field.ids") as symbol & {
    readonly __value: FieldIds;
  };
  export const FieldInvalidKey = Symbol("astroaccess.field.invalid") as symbol & {
    readonly __value: { readonly value: boolean };
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "invalid" | "children" | "class" | "style" | "ref"> &
    FieldProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    invalid = false,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  const uid = $props.id();
  const id = `uf-id-${uid}-0`;
  const ids: FieldIds = {
    control: `${id}-control`,
    description: `${id}-description`,
    error: `${id}-error`,
  };
  const isInvalid = $derived(invalid);

  setContext(FieldIdsKey, ids);

  setContext(
    FieldInvalidKey,
    refObject(() => isInvalid),
  );

  onMount(() => {
    if (root) wireFieldControl(root, ids, invalid);
  });

  let previousInvalid = untrack(() => invalid);
  $effect(() => {
    const value = invalid;
    if (Object.is(value, previousInvalid)) return;
    previousInvalid = value;
    untrack(() => {
      if (root) wireFieldControl(root, ids, value);
    });
  });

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
  class={["grid gap-2", className]}
  data-field="true"
  data-invalid={isInvalid ? "true" : undefined}
  {style}
  {...attributes}
>{@render children?.()}</div>
