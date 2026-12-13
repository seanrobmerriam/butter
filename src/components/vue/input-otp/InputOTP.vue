<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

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

export const InputOTPValueKey: InjectionKey<ComputedRef<string>> = Symbol(
  "astroaccess.input-otp.value",
);
export const InputOTPContextKey: InjectionKey<ComputedRef<InputOTPContext | undefined>> = Symbol(
  "astroaccess.input-otp.context",
);
</script>

<script setup lang="ts">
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
import { computed, provide } from "vue";

const {
  maxLength,
  pattern = "digits",
  disabled = false,
  defaultValue = "",
  name = undefined,
} = defineProps<InputOTPProps>();
const emit = defineEmits<{ complete: [value: string] }>();
defineSlots<{ default?(): unknown }>();
const value = defineModel<string | undefined>("value", { default: undefined });

const current = computed(() => value.value ?? defaultValue);
const source = computed(() => patternSource(pattern));

provide(InputOTPValueKey, current);

const context = computed((): InputOTPContext | undefined => ({
  pattern: patternSource(pattern),
  disabled,
}));

provide(InputOTPContextKey, context);

function write(next: string) {
  value.value = next;
  if (next.length === maxLength && !next.includes(" ")) emit("complete", next);
}

function onInput(event: Event) {
  const index = slotIndex(event.target);
  if (index < 0) return;
  const raw = event.target instanceof HTMLInputElement ? event.target.value : "";
  const char = cleanChar(raw, source.value);
  write(setChar(current.value, index, char, maxLength));
  if (char !== "" && index < maxLength - 1) focusSlot(event.currentTarget, index + 1);
}

function onKeydown(event: KeyboardEvent) {
  const index = slotIndex(event.target);
  if (index < 0) return;
  const root = event.currentTarget;
  if (event.key === "Backspace" && (current.value[index] ?? " ") === " " && index > 0) {
    write(setChar(current.value, index - 1, "", maxLength));
    focusSlot(root, index - 1);
  } else if (event.key === "ArrowLeft" && index > 0) {
    focusSlot(root, index - 1);
  } else if (event.key === "ArrowRight" && index < otpSlots(root).length - 1) {
    focusSlot(root, index + 1);
  } else if (event.key === "Delete") {
    write(setChar(current.value, index, "", maxLength));
  }
}

function onPaste(event: ClipboardEvent) {
  const index = Math.max(0, slotIndex(event.target));
  const next = pasteChars(
    current.value,
    index,
    pastedText(event.clipboardData),
    source.value,
    maxLength,
  );
  write(next);
  const empty = Array.from({ length: maxLength }, (_, i) => next[i] ?? " ").indexOf(" ");
  focusSlot(event.currentTarget, empty === -1 ? maxLength - 1 : empty);
}
</script>

<template>
  <div
    role="presentation"
    class="flex items-center gap-2"
    :class="disabled ? 'opacity-50 cursor-not-allowed' : null"
    data-input-otp="true"
    :data-disabled="disabled ? 'true' : undefined"
    @input="(event) => onInput(event)"
    @keydown="(event) => onKeydown(event)"
    @paste.prevent="(event) => onPaste(event)"
  >
    <div role="group" aria-label="One-time password input" class="contents">
      <slot />
    </div>
    <input
      v-if="name"
      type="hidden"
      :name="name"
      :value="current.replace(/ /g, '')"
      data-otp-hidden-input="true"
    />
  </div>
</template>
