<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { RadioGroupContext } from "./RadioGroup.svelte";

  export interface RadioGroupItemProps {
    value: string;
    /** Group name for standalone use outside a RadioGroup (which sets it automatically). */
    name?: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import { RadioGroupContextKey, RadioGroupValueKey } from "./RadioGroup.svelte";
  import { getContext, hasContext, untrack } from "svelte";
  import type { ClassValue, HTMLLabelAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLLabelAttributes,
    "value" | "name" | "disabled" | "children" | "class" | "style" | "ref"
  > &
    RadioGroupItemProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["label"] | null;
    };

  let {
    value,
    name,
    disabled = false,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const none = $derived("");
  const groupValue = hasContext(RadioGroupValueKey)
    ? getContext<(typeof RadioGroupValueKey)["__value"]>(RadioGroupValueKey)
    : refObject(() => none);
  const alone = $derived.by((): RadioGroupContext | undefined => undefined);
  const group = hasContext(RadioGroupContextKey)
    ? getContext<(typeof RadioGroupContextKey)["__value"]>(RadioGroupContextKey)
    : refObject(() => alone);
  let picked = $state.raw(groupValue.value);
  const isDisabled = $derived(disabled || (group.value?.disabled ?? false));

  let previousGroupValue = untrack(() => groupValue.value);
  $effect.pre(() => {
    const next = groupValue.value;
    if (Object.is(next, previousGroupValue)) return;
    previousGroupValue = next;
    untrack(() => {
      picked = next;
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

<label
  class={["aspect-square size-4 shrink-0 rounded-full border border-input cursor-pointer ring-offset-background transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 has-[:checked]:border-primary", className]}
  data-radio-group-item="true"
  data-disabled={isDisabled ? "true" : undefined}
  {style}
  bind:this={ref}
  {...attributes}
>
  <input
    type="radio"
    name={group.value?.name ?? name ?? ""}
    {value}
    disabled={isDisabled}
    class="peer sr-only"
    bind:group={picked}
  /><span
    class="flex items-center justify-center size-full rounded-full after:content-[''] after:block after:size-2 after:rounded-full after:bg-primary after:scale-0 after:transition-transform peer-checked:after:scale-100"
  ></span>
</label>
