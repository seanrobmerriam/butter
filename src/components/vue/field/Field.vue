<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface FieldProps {
  /** Marks the field invalid: sets aria-invalid on the control and shows FieldError. */
  invalid?: boolean;
}

export interface FieldIds {
  control: string;
  description: string;
  error: string;
}

export const FieldIdsKey: InjectionKey<FieldIds> = Symbol("astroaccess.field.ids");
export const FieldInvalidKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.field.invalid",
);
</script>

<script setup lang="ts">
import { wireFieldControl } from "./field-control";
import { computed, onMounted, provide, useId, useTemplateRef, watch } from "vue";

const { invalid = false } = defineProps<FieldProps>();
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLDivElement>("root");
const id = `uf-id-${useId()}`;
const ids: FieldIds = {
  control: `${id}-control`,
  description: `${id}-description`,
  error: `${id}-error`,
};
const isInvalid = computed(() => invalid);

provide(FieldIdsKey, ids);

provide(FieldInvalidKey, isInvalid);

onMounted(() => {
  if (root.value) wireFieldControl(root.value, ids, invalid);
});

watch(
  () => invalid,
  (value) => {
    if (root.value) wireFieldControl(root.value, ids, value);
  },
  { flush: "post" },
);
</script>

<template>
  <div
    ref="root"
    class="grid gap-2"
    data-field="true"
    :data-invalid="isInvalid ? 'true' : undefined"
  >
    <slot />
  </div>
</template>
