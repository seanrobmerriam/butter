<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export const NavigationMenuActiveKey: InjectionKey<ComputedRef<string | null>> = Symbol(
  "astroaccess.navigation-menu.active",
);
</script>

<script setup lang="ts">
import { ownTarget } from "../lib/dom";
import { contentLinks, itemTrigger, leftItem } from "./nav";
import { computed, onMounted, onUnmounted, provide, ref, shallowRef, useTemplateRef } from "vue";

const scope = "[data-navigation-menu]";
const CLOSE_DELAY = 150;

defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLElement>("root");
const active = ref<string | null>(null);
const timer = shallowRef<ReturnType<typeof setTimeout> | null>(null);
const current = computed(() => active.value);

provide(NavigationMenuActiveKey, current);

function cancelClose() {
  clearTimeout(timer.value ?? undefined);
  timer.value = null;
}

function scheduleClose() {
  cancelClose();
  timer.value = setTimeout(() => {
    active.value = null;
  }, CLOSE_DELAY);
}

function itemOf(target: EventTarget | null, self: EventTarget | null): string | null {
  return ownTarget(target, self, "[data-navigation-menu-item]", scope)?.dataset["itemId"] ?? null;
}

function onDocumentClick(event: MouseEvent) {
  const target = event.target;
  if (active.value !== null && target instanceof Node && !root.value?.contains(target))
    active.value = null;
}

onMounted(() => document.addEventListener("click", onDocumentClick));

onUnmounted(() => {
  document.removeEventListener("click", onDocumentClick);
  cancelClose();
});

function onClick(event: MouseEvent) {
  const self = event.currentTarget;
  if (!ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)) return;
  const item = itemOf(event.target, self);
  cancelClose();
  // Hovering or tapping opens the panel before its click arrives, so only a keyboard click (detail 0) closes it.
  active.value = event.detail === 0 && active.value === item ? null : item;
}

function onOver(target: EventTarget | null, self: EventTarget | null) {
  const item = itemOf(target, self);
  cancelClose();
  if (item !== null && itemTrigger(root.value, item)) active.value = item;
}

function onFocusout(next: EventTarget | null) {
  if (leftItem(root.value, active.value, next)) scheduleClose();
}

function onKeydown(event: KeyboardEvent) {
  const self = event.currentTarget;
  const item = itemOf(event.target, self);
  if (event.key === "Escape" && active.value !== null) {
    const open = active.value;
    active.value = null;
    itemTrigger(root.value, open)?.focus();
  } else if (
    event.key === "ArrowDown" &&
    item !== null &&
    ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)
  ) {
    active.value = item;
    setTimeout(() => contentLinks(root.value, item)[0]?.focus());
  } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && item !== null) {
    const links = contentLinks(root.value, item);
    const index = links.findIndex((link) => link === event.target);
    if (index === -1) return;
    const step = event.key === "ArrowDown" ? 1 : -1;
    links[(index + step + links.length) % links.length]?.focus();
  }
}

function onKeydown_1(event: KeyboardEvent) {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") event.preventDefault();
  onKeydown(event);
}
</script>

<template>
  <nav
    ref="root"
    class="relative z-10 flex max-w-max flex-1 items-center justify-center"
    data-navigation-menu="true"
  >
    <div
      role="presentation"
      class="contents"
      @click="(event) => onClick(event)"
      @mouseover="(event) => onOver(event.target, event.currentTarget)"
      @focusin="cancelClose()"
      @mouseleave="scheduleClose()"
      @focusout="(event) => onFocusout(event.relatedTarget)"
      @keydown="onKeydown_1"
    >
      <slot />
    </div>
  </nav>
</template>
