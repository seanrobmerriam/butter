<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import {
    cleanChar,
    focusSlot,
    otpSlots,
    pasteChars,
    pastedText,
    patternSource,
    setChar,
    slotIndex,
  } from "./otp";

  export interface InputOTPContext {
    /** The regex source each character must match. */
    pattern: string;
    disabled: boolean;
  }

  export interface InputOTPProps {
    /** Maximum length of the OTP (number of slots) */
    maxLength: number;
    /** "digits", "alphanumeric", or a regex of your own (default: digits) */
    pattern?: string;
    disabled?: boolean;
    /** Initial value, when `v-model:value` isn't bound. */
    defaultValue?: string;
    /** Name attribute for form submission */
    name?: string;
  }

  export const InputOTPValueKey = Symbol("astroaccess.input-otp.value") as symbol & {
    readonly __value: { readonly value: string };
  };
  export const InputOTPContextKey = Symbol("astroaccess.input-otp.context") as symbol & {
    readonly __value: { readonly value: InputOTPContext | undefined };
  };
</script>

<script lang="ts">
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "maxLength"
    | "pattern"
    | "disabled"
    | "defaultValue"
    | "name"
    | "oncomplete"
    | "value"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    InputOTPProps & {
      oncomplete?: (value: string) => void;
      value?: string;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    maxLength,
    pattern = "digits",
    disabled = false,
    defaultValue = "",
    name,
    oncomplete,
    value = $bindable(),
    children,
    class: className,
    style,
    ref = $bindable(null),
    oninput,
    onkeydown,
    onpaste,
    ...attributes
  }: Props = $props();

  const current = $derived(value ?? defaultValue);
  const source = $derived(patternSource(pattern));

  setContext(
    InputOTPValueKey,
    refObject(() => current),
  );

  const context = $derived.by((): InputOTPContext | undefined => ({
    pattern: patternSource(pattern),
    disabled,
  }));

  setContext(
    InputOTPContextKey,
    refObject(() => context),
  );

  function write(next: string) {
    value = next;
    if (next.length === maxLength && !next.includes(" ")) oncomplete?.(next);
  }

  function onInput(event: Event) {
    const index = slotIndex(event.target);
    if (index < 0) return;
    const raw = event.target instanceof HTMLInputElement ? event.target.value : "";
    const char = cleanChar(raw, source);
    write(setChar(current, index, char, maxLength));
    if (char !== "" && index < maxLength - 1) focusSlot(event.currentTarget, index + 1);
  }

  function onKeydown(event: KeyboardEvent) {
    const index = slotIndex(event.target);
    if (index < 0) return;
    const root = event.currentTarget;
    if (event.key === "Backspace" && (current[index] ?? " ") === " " && index > 0) {
      write(setChar(current, index - 1, "", maxLength));
      focusSlot(root, index - 1);
    } else if (event.key === "ArrowLeft" && index > 0) {
      focusSlot(root, index - 1);
    } else if (event.key === "ArrowRight" && index < otpSlots(root).length - 1) {
      focusSlot(root, index + 1);
    } else if (event.key === "Delete") {
      write(setChar(current, index, "", maxLength));
    }
  }

  function onPaste(event: ClipboardEvent) {
    const index = Math.max(0, slotIndex(event.target));
    const next = pasteChars(current, index, pastedText(event.clipboardData), source, maxLength);
    write(next);
    const empty = Array.from({ length: maxLength }, (_, i) => next[i] ?? " ").indexOf(" ");
    focusSlot(event.currentTarget, empty === -1 ? maxLength - 1 : empty);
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
  class={["flex items-center gap-2", disabled ? "opacity-50 cursor-not-allowed" : null, className]}
  data-input-otp="true"
  data-disabled={disabled ? "true" : undefined}
  oninput={(event) => {
    onInput(event);
    oninput?.(event);
  }}
  onkeydown={(event) => {
    onKeydown(event);
    onkeydown?.(event);
  }}
  onpaste={(event) => {
    event.preventDefault();
    onPaste(event);
    onpaste?.(event);
  }}
  {style}
  bind:this={ref}
  {...attributes}
>
  <div
    role="group"
    aria-label="One-time password input"
    class="contents"
  >{@render children?.()}</div
  >{#if name}
    <input
      type="hidden"
      {name}
      {...{ value: current.replace(/ /g, "") }}
      data-otp-hidden-input="true"
    />
  {/if}
</div>
