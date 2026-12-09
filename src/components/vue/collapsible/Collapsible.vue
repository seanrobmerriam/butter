<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export const CollapsibleOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.collapsible.open",
);
export const CollapsibleContentIdKey: InjectionKey<string> = Symbol(
  "astroaccess.collapsible.content-id",
);
</script>

<script setup lang="ts">
import { ownTarget } from "../lib/dom";
import { computed, provide, useId } from "vue";

const scope = "[data-collapsible]";

defineSlots<{ default?(): unknown }>();
const open = defineModel<boolean>("open", { default: false });

const id = `uf-id-${useId()}`;
const isOpen = computed(() => open.value);

provide(CollapsibleOpenKey, isOpen);

provide(CollapsibleContentIdKey, `${id}-content`);

function onClick(event: MouseEvent) {
  if (ownTarget(event.target, event.currentTarget, "[data-collapsible-trigger]", scope))
    open.value = !open.value;
}
</script>

<template>
  <div
    role="presentation"
    class="w-full"
    data-collapsible="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @click="(event) => onClick(event)"
  >
    <slot />
  </div>
</template>
