<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { Folder01Icon, FolderOpenIcon } from "../icon/icons";
import { TreeExpandedKey } from "./Tree.vue";
import type { TreeNodeData } from "./nodes";
import { computed, inject } from "vue";

export interface TreeBranchProps {
  nodes: TreeNodeData[];
  /** 1 for the tree's top level. */
  level: number;
  /** The tree's accessible name, at the top level. */
  label?: string;
}

const rowClasses =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const { nodes, level, label = undefined } = defineProps<TreeBranchProps>();
const slots = defineSlots<{ node?(props: { node: TreeNodeData; open: boolean }): unknown }>();
defineOptions({ name: "TreeBranch" });

const none = computed((): string[] => []);
const expanded = inject(TreeExpandedKey, none);
</script>

<template>
  <ul
    :role="level === 1 ? 'tree' : 'group'"
    :aria-label="level === 1 ? label : undefined"
    :class="level === 1 ? null : 'ml-4 border-l pl-2'"
  >
    <li
      v-for="(node, index) in nodes"
      :key="node.id"
      role="treeitem"
      :aria-level="level"
      :aria-setsize="nodes.length"
      :aria-posinset="index + 1"
      :aria-expanded="node.children ? (expanded.includes(node.id) ? 'true' : 'false') : undefined"
      class="tree-item"
      data-tree-item="true"
      :data-state="expanded.includes(node.id) ? 'open' : 'closed'"
    >
      <component
        :is="node.href && !node.children ? 'a' : 'div'"
        :href="(node.href && !node.children ? 'a' : 'div') === 'a' ? node.href && !node.children ? node.href : undefined : undefined"
        :tabindex="level === 1 && index === 0 ? 0 : -1"
        :class="rowClasses"
        data-tree-row="true"
        :data-id="node.id"
        :data-branch="node.children ? '' : undefined"
      >
        <span
          v-if="node.children"
          class="inline-flex shrink-0 items-center justify-center"
          aria-hidden="true"
        >
          <HugeIcon v-if="expanded.includes(node.id)" :icon="FolderOpenIcon" class="size-4" />
          <HugeIcon v-else :icon="Folder01Icon" class="size-4" />
        </span>
        <slot name="node" :node="node" :open="expanded.includes(node.id)">
          <span>{{ node.label }}</span>
        </slot>
      </component>
      <div
        v-if="node.children"
        data-tree-children="true"
        :class="expanded.includes(node.id) ? null : 'hidden'"
      >
        <TreeBranch :nodes="node.children" :level="level + 1">
          <template v-if="slots.node" #node="slotProps">
            <slot name="node" v-bind="slotProps" />
          </template>
        </TreeBranch>
      </div>
    </li>
  </ul>
</template>
