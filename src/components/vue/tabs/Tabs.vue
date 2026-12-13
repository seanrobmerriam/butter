<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export type TabsOrientation = "horizontal" | "vertical";

export interface TabsContext {
  /** Prefix of the trigger and panel ids, which add the tab's value. */
  idBase: string;
  orientation: TabsOrientation;
}

export interface TabsProps {
  /** The tab selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  orientation?: TabsOrientation;
  /**
   * Sync the active tab with a URL search param of this name, so the
   * selected tab survives reloads and can be shared as a link.
   */
  syncKey?: string;
}

export const TabsValueKey: InjectionKey<ComputedRef<string>> = Symbol("astroaccess.tabs.value");
export const TabsContextKey: InjectionKey<ComputedRef<TabsContext | undefined>> = Symbol(
  "astroaccess.tabs.context",
);
</script>

<script setup lang="ts">
import { ownTarget } from "../lib/dom";
import { readSearchParam, writeSearchParam } from "./url";
import { computed, onMounted, provide, useId, watch } from "vue";

const scope = "[data-tabs]";

const {
  defaultValue = "",
  orientation = "horizontal",
  syncKey = undefined,
} = defineProps<TabsProps>();
defineSlots<{ default?(): unknown }>();
const value = defineModel<string | undefined>("value", { default: undefined });

const id = `uf-id-${useId()}`;
const selected = computed(() => value.value ?? defaultValue);

provide(TabsValueKey, selected);

const context = computed((): TabsContext | undefined => ({ idBase: id, orientation }));

provide(TabsContextKey, context);

onMounted(() => {
  const fromUrl = syncKey ? readSearchParam(syncKey) : null;
  if (fromUrl) value.value = fromUrl;
});

watch(selected, (next) => {
  if (syncKey) writeSearchParam(syncKey, next);
});

function onClick(event: MouseEvent) {
  const trigger = ownTarget(event.target, event.currentTarget, "[data-tabs-trigger]", scope);
  const next = trigger?.dataset["value"];
  if (next !== undefined && !trigger?.hasAttribute("disabled")) value.value = next;
}
</script>

<template>
  <div
    role="presentation"
    class="w-full"
    :class="orientation === 'vertical' ? 'grid grid-cols-1 lg:grid-cols-2 gap-4' : null"
    data-tabs="true"
    :data-orientation="orientation"
    @click="(event) => onClick(event)"
  >
    <slot />
  </div>
</template>
