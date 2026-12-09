<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface CommandDialogIds {
  content: string;
  title: string;
  description: string;
}

export interface CommandDialogProps {
  /** Cmd/Ctrl + this key toggles the dialog from anywhere in the page; "" turns it off. */
  hotkey?: string;
}

export const CommandDialogOpenKey: InjectionKey<ComputedRef<boolean>> = Symbol(
  "astroaccess.command-dialog.open",
);
export const CommandDialogIdsKey: InjectionKey<CommandDialogIds> = Symbol(
  "astroaccess.command-dialog.ids",
);
</script>

<script setup lang="ts">
import {
  activeElement,
  cancelDefault,
  focusFirst,
  inOwnModal,
  isHotkey,
  lockScroll,
  ownPart,
  ownTarget,
  unlockScroll,
} from "../lib/dom";
import {
  computed,
  onMounted,
  onUnmounted,
  provide,
  shallowRef,
  useId,
  useTemplateRef,
  watch,
} from "vue";

const scope = "[data-command-dialog]";

const { hotkey = "k" } = defineProps<CommandDialogProps>();
defineSlots<{ default?(): unknown }>();
const open = defineModel<boolean>("open", { default: false });

const root = useTemplateRef<HTMLDivElement>("root");
const returnFocus = shallowRef<HTMLElement | null>(null);
const id = `uf-id-${useId()}`;
const isOpen = computed(() => open.value);

provide(CommandDialogOpenKey, isOpen);

provide(CommandDialogIdsKey, {
  content: `${id}-content`,
  title: `${id}-title`,
  description: `${id}-description`,
});

watch(
  () => open.value,
  (value) => {
    if (value) {
      returnFocus.value = activeElement();
      lockScroll();
      focusFirst(ownPart(root.value, "[data-command-dialog-content]", scope));
    } else {
      unlockScroll();
      returnFocus.value?.focus();
      returnFocus.value = null;
    }
  },
  { flush: "post" },
);

function onHotkey(event: KeyboardEvent) {
  if (!isHotkey(event, hotkey)) return;
  cancelDefault(event);
  open.value = !open.value;
}

onMounted(() => document.addEventListener("keydown", onHotkey));

onUnmounted(() => {
  document.removeEventListener("keydown", onHotkey);
  if (open.value) unlockScroll();
});

function onClick(event: MouseEvent) {
  const target = event.target;
  const self = event.currentTarget;
  if (ownTarget(target, self, "[data-command-dialog-trigger]", scope)) open.value = true;
  else if (
    ownTarget(target, self, "[data-command-dialog-close]", scope) ||
    ownTarget(target, self, "[data-command-dialog-overlay]", scope) ||
    ownTarget(target, self, "[data-command-item]:not([data-disabled='true'])", scope)
  )
    open.value = false;
}

function onKeydown(event: KeyboardEvent) {
  if (
    event.key === "Escape" &&
    open.value &&
    inOwnModal(event.target, ownPart(root.value, "[data-command-dialog-content]", scope))
  ) {
    open.value = false;
  }
}
</script>

<template>
  <div
    ref="root"
    role="presentation"
    data-command-dialog="true"
    :data-state="isOpen ? 'open' : 'closed'"
    @click="(event) => onClick(event)"
    @keydown="(event) => onKeydown(event)"
  >
    <slot />
  </div>
</template>
