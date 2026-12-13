<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface CommandState {
  /** What the CommandInput holds. */
  query: string;
  /** The highlighted item's value. */
  active: string;
  /** How many items match the query. */
  matches: number;
}

export const CommandStateKey: InjectionKey<ComputedRef<CommandState>> = Symbol(
  "astroaccess.command.state",
);
export const CommandIdKey: InjectionKey<string> = Symbol("astroaccess.command.id");
</script>

<script setup lang="ts">
import { clickTarget, ownTarget } from "../lib/dom";
import { itemByValue, selectableItems, stepActive } from "./match";
import { computed, onMounted, provide, ref, useId, useTemplateRef, watch } from "vue";

const scope = "[data-command]";

const emit = defineEmits<{ select: [value: string] }>();
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLDivElement>("root");
const query = ref("");
const active = ref("");
const matches = ref(0);
const id = `uf-id-${useId()}`;
const state = computed((): CommandState => ({
  query: query.value,
  active: active.value,
  matches: matches.value,
}));

provide(CommandStateKey, state);

provide(CommandIdKey, id);

function refresh() {
  const items = selectableItems(root.value);
  matches.value = items.length;
  if (!items.some((item) => item.dataset["value"] === active.value))
    active.value = items[0]?.dataset["value"] ?? "";
}

onMounted(() => refresh());

watch(query, () => refresh(), { flush: "post" });

function onInput(event: Event) {
  const target = event.target;
  if (
    target instanceof HTMLInputElement &&
    ownTarget(target, event.currentTarget, "[data-command-input]", scope)
  ) {
    query.value = target.value;
  }
}

function onClick(event: MouseEvent) {
  const item = ownTarget(event.target, event.currentTarget, "[data-command-item]", scope);
  const value = item?.dataset["value"];
  if (value === undefined || item?.dataset["disabled"] === "true") return;
  active.value = value;
  emit("select", value);
}

function onPoint(target: EventTarget | null, self: EventTarget | null) {
  const value = ownTarget(target, self, "[data-command-item]", scope)?.dataset["value"];
  if (value !== undefined) active.value = value;
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    active.value =
      stepActive(root.value, active.value, event.key === "ArrowDown" ? 1 : -1) ?? active.value;
  } else if (event.key === "Enter") {
    clickTarget(itemByValue(root.value, active.value));
  }
}

function onKeydown_1(event: KeyboardEvent) {
  if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter")
    event.preventDefault();
  onKeydown(event);
}
</script>

<template>
  <div
    ref="root"
    role="presentation"
    class="flex h-full w-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground"
    data-command="true"
    @input="(event) => onInput(event)"
    @click="(event) => onClick(event)"
    @mouseover="(event) => onPoint(event.target, event.currentTarget)"
    @focusin="(event) => onPoint(event.target, event.currentTarget)"
    @keydown="onKeydown_1"
  >
    <slot />
  </div>
</template>
