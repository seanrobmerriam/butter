<script lang="ts">
import type { TreeNodeData } from "./nodes";
import type { ComputedRef, InjectionKey } from "vue";

export interface TreeProps {
  nodes: TreeNodeData[];
  label?: string;
  /** The branches open at first, when `v-model:expanded` isn't bound. */
  defaultExpanded?: string[];
}

export const TreeExpandedKey: InjectionKey<ComputedRef<string[]>> = Symbol(
  "astroaccess.tree.expanded",
);
</script>

<script setup lang="ts">
import TreeBranch from "./TreeBranch.vue";
import { firstChildRow, focusRow, parentRow, rowHasChildren, rowId } from "./nodes";
import { computed, provide, useTemplateRef } from "vue";

const { nodes, label = "Tree navigation", defaultExpanded = [] } = defineProps<TreeProps>();
const slots = defineSlots<{ node?(props: { node: TreeNodeData; open: boolean }): unknown }>();
const expanded = defineModel<string[] | undefined>("expanded", { default: undefined });

const root = useTemplateRef<HTMLDivElement>("root");
const open = computed(() => expanded.value ?? defaultExpanded);

provide(TreeExpandedKey, open);

function setOpen(id: string, value: boolean) {
  const current = open.value;
  if (value && !current.includes(id)) expanded.value = [...current, id];
  else if (!value && current.includes(id)) expanded.value = current.filter((other) => other !== id);
}

function onClick(event: MouseEvent) {
  const id = rowId(event.target);
  if (id !== null && rowHasChildren(event.target)) setOpen(id, !open.value.includes(id));
}

function onKeydown(event: KeyboardEvent) {
  const target = event.target;
  const id = rowId(target);
  if (id === null) return;
  const isOpen = open.value.includes(id);
  const branch = rowHasChildren(target);
  if (event.key === "ArrowDown") focusRow(root.value, target, "next");
  else if (event.key === "ArrowUp") focusRow(root.value, target, "previous");
  else if (event.key === "Home") focusRow(root.value, target, "first");
  else if (event.key === "End") focusRow(root.value, target, "last");
  else if (event.key === "ArrowRight" && branch && !isOpen) setOpen(id, true);
  else if (event.key === "ArrowRight" && branch) firstChildRow(target)?.focus();
  else if (event.key === "ArrowLeft" && branch && isOpen) setOpen(id, false);
  else if (event.key === "ArrowLeft") parentRow(target)?.focus();
}

function onKeydown_1(event: KeyboardEvent) {
  if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
    event.preventDefault();
  onKeydown(event);
}
</script>

<template>
  <div
    ref="root"
    role="presentation"
    class="tree"
    data-tree="true"
    @click="(event) => onClick(event)"
    @keydown="onKeydown_1"
  >
    <TreeBranch :nodes="nodes" :level="1" :label="label">
      <template v-if="slots.node" #node="slotProps">
        <slot name="node" v-bind="slotProps" />
      </template>
    </TreeBranch>
  </div>
</template>
