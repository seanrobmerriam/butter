<script setup lang="ts">
import PaginationEllipsis from "./PaginationEllipsis.vue";
import PaginationLink from "./PaginationLink.vue";
import PaginationNext from "./PaginationNext.vue";
import PaginationPrevious from "./PaginationPrevious.vue";
import { pageHref, pageItems } from "./pages";
import { computed } from "vue";

export interface PaginationProps {
  /** The number of pages. */
  total: number;
  /** How many pages show on each side of the current one before an ellipsis. */
  siblings?: number;
  /** Links each page: `{page}` is replaced by its number. Without it, pages are buttons that set `page`. */
  href?: string;
}

const { total, siblings = 1, href = undefined } = defineProps<PaginationProps>();
const page = defineModel<number>("page", { default: 1 });

const items = computed(() => pageItems(page.value, total, siblings));

function selectPage(next: number | null) {
  if (next !== null) page.value = next;
}
</script>

<template>
  <nav aria-label="pagination" class="mx-auto flex w-full justify-center">
    <ul class="flex flex-row items-center gap-1">
      <li>
        <PaginationPrevious
          :href="href !== undefined && page > 1 ? pageHref(href, page - 1) : undefined"
          :aria-disabled="page <= 1 ? 'true' : undefined"
          @click="() => (page = Math.max(1, page - 1))"
        />
      </li>
      <li v-for="item in items" :key="item.key">
        <PaginationEllipsis v-if="item.page === null" />
        <PaginationLink
          v-else
          :href="href !== undefined ? pageHref(href, item.page) : undefined"
          :is-active="item.page === page"
          @click="() => selectPage(item.page)"
        >{{ item.page }}</PaginationLink>
      </li>
      <li>
        <PaginationNext
          :href="href !== undefined && page < total ? pageHref(href, page + 1) : undefined"
          :aria-disabled="page >= total ? 'true' : undefined"
          @click="() => (page = Math.min(total, page + 1))"
        />
      </li>
    </ul>
  </nav>
</template>
