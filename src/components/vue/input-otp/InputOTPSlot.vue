<script setup lang="ts">
import { type InputOTPContext, InputOTPContextKey, InputOTPValueKey } from "./InputOTP.vue";
import { cleanChar } from "./otp";
import { type IntrinsicElementAttributes, computed, inject, ref, watch } from "vue";

export interface InputOTPSlotProps {
  /** Index of the slot (0-based) */
  index: number;
  /** Whether to show an invalid state */
  invalid?: boolean;
}

const { index, invalid = false } = defineProps<
  InputOTPSlotProps &
    /* @vue-ignore */ (Omit<
      IntrinsicElementAttributes["input"],
      "index" | "invalid" | "autocomplete"
    > &
      Partial<Record<"autocomplete", string>>)
>();
defineOptions({ inheritAttrs: false });

const empty = computed(() => "");
const value = inject(InputOTPValueKey, empty);
const alone = computed((): InputOTPContext | undefined => undefined);
const otp = inject(InputOTPContextKey, alone);
const char = ref((value.value[index] ?? "").trim());

watch(
  () => value.value[index] ?? "",
  (next) => {
    char.value = next.trim();
  },
);

function sanitize() {
  char.value = cleanChar(char.value, otp.value?.pattern ?? "^[0-9]*$");
}

/** The scope attributes of the styled parents that render this component, for its root. */
function scopeAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => name.startsWith("data-uf-")));
}

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => !name.startsWith("data-uf-")));
}
</script>

<template>
  <div data-otp-slot-wrapper="true" class="group relative" v-bind="scopeAttrs($attrs)">
    <input
      v-model="char"
      type="text"
      inputmode="numeric"
      autocomplete="one-time-code"
      :disabled="otp?.disabled ?? false"
      class="relative w-10 h-12 text-center text-lg font-medium bg-background border border-input rounded-md transition-all duration-150 focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/10 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
      :class="invalid ? 'border-destructive focus:border-destructive focus:ring-destructive/10' : null"
      data-otp-slot="true"
      :data-otp-index="index"
      :data-filled="char ? 'true' : undefined"
      :aria-label="`Digit ${index + 1}`"
      :aria-invalid="invalid ? 'true' : undefined"
      @input="sanitize()"
      @focus="(event) => (event.target as HTMLInputElement).select()"
      v-bind="restAttrs($attrs)"
    />
    <div
      v-if="char === ''"
      class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0 group-focus-within:opacity-100"
    >
      <div class="w-px h-6 bg-foreground animate-pulse"></div>
    </div>
  </div>
</template>
