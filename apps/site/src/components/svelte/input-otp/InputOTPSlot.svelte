<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import type { InputOTPContext } from "./InputOTP.svelte";
  import { cleanChar } from "./otp";

  export interface InputOTPSlotProps {
    /** Index of the slot (0-based) */
    index: number;
    /** Whether to show an invalid state */
    invalid?: boolean;
  }
</script>

<script lang="ts">
  import { scopeAttributes } from "../_unframework/scopeAttributes";
  import { InputOTPContextKey, InputOTPValueKey } from "./InputOTP.svelte";
  import { getContext, hasContext, untrack } from "svelte";
  import type { ClassValue, HTMLInputAttributes } from "svelte/elements";

  type Props = Omit<
    HTMLInputAttributes,
    "index" | "invalid" | "children" | "class" | "style" | "ref"
  > &
    InputOTPSlotProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    index,
    invalid = false,
    class: className,
    style,
    ref = $bindable(null),
    oninput,
    onfocus,
    ...rest
  }: Props = $props();

  const empty = $derived("");
  const value = hasContext(InputOTPValueKey)
    ? getContext<(typeof InputOTPValueKey)["__value"]>(InputOTPValueKey)
    : refObject(() => empty);
  const alone = $derived.by((): InputOTPContext | undefined => undefined);
  const otp = hasContext(InputOTPContextKey)
    ? getContext<(typeof InputOTPContextKey)["__value"]>(InputOTPContextKey)
    : refObject(() => alone);
  let char = $state(untrack(() => (value.value[index] ?? "").trim()));

  const watchedNext = $derived(value.value[index] ?? "");
  let previousNext = untrack(() => watchedNext);
  $effect.pre(() => {
    const next = watchedNext;
    if (Object.is(next, previousNext)) return;
    previousNext = next;
    untrack(() => {
      char = next.trim();
    });
  });

  function sanitize() {
    char = cleanChar(char, otp.value?.pattern ?? "^[0-9]*$");
  }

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

<div data-otp-slot-wrapper="true" class="group relative" bind:this={ref} {...scopeAttributes(rest)}>
  <input
    type="text"
    inputmode="numeric"
    autocomplete="one-time-code"
    disabled={otp.value?.disabled ?? false}
    class={["relative w-10 h-12 text-center text-lg font-medium", "bg-background border border-input rounded-md", "transition-all duration-150", "focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/10 focus:outline-none", "disabled:cursor-not-allowed disabled:opacity-50", invalid ? "border-destructive focus:border-destructive focus:ring-destructive/10" : null, className]}
    data-otp-slot="true"
    data-otp-index={index}
    data-filled={char ? "true" : undefined}
    aria-label={`Digit ${index + 1}`}
    aria-invalid={invalid ? "true" : undefined}
    bind:value={char}
    oninput={(event) => {
      sanitize();
      oninput?.(event);
    }}
    onfocus={(event) => {
      (event.target as HTMLInputElement).select();
      onfocus?.(event);
    }}
    {style}
    {...restAttributes(rest)}
  />{#if char === ""}
    <div
      class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0 group-focus-within:opacity-100"
    >
      <div class="w-px h-6 bg-foreground animate-pulse"></div>
    </div>
  {/if}
</div>
