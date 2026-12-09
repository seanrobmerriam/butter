<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { pageHref, pageItems } from "./pages";

  export interface PaginationProps {
    /** The number of pages. */
    total: number;
    /** How many pages show on each side of the current one before an ellipsis. */
    siblings?: number;
    /** Links each page: `{page}` is replaced by its number. Without it, pages are buttons that set `page`. */
    href?: string;
  }
</script>

<script lang="ts">
  import PaginationEllipsis from "./PaginationEllipsis.svelte";
  import PaginationLink from "./PaginationLink.svelte";
  import PaginationNext from "./PaginationNext.svelte";
  import PaginationPrevious from "./PaginationPrevious.svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["nav"],
    "total" | "siblings" | "href" | "page" | "children" | "class" | "style" | "ref"
  > &
    PaginationProps & {
      page?: number;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["nav"] | null;
    };

  let {
    total,
    siblings = 1,
    href,
    page = $bindable(1),
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const items = $derived(pageItems(page, total, siblings));

  function selectPage(next: number | null) {
    if (next !== null) page = next;
  }
</script>

<nav
  aria-label="pagination"
  class={["mx-auto flex w-full justify-center", className]}
  {style}
  bind:this={ref}
  {...attributes}
>
  <ul class="flex flex-row items-center gap-1">
    <li>
      <PaginationPrevious
        href={href !== undefined && page > 1 ? pageHref(href, page - 1) : undefined}
        aria-disabled={page <= 1 ? "true" : undefined}
        onclick={() => (page = Math.max(1, page - 1))}
      />
    </li
    >{#each items as item (item.key)}
      <li>
        {#if item.page === null}
          <PaginationEllipsis />
        {:else}
          <PaginationLink
            href={href !== undefined ? pageHref(href, item.page) : undefined}
            isActive={item.page === page}
            onclick={() => selectPage(item.page)}
          >{item.page}</PaginationLink>
        {/if}
      </li>
    {/each}<li>
      <PaginationNext
        href={href !== undefined && page < total ? pageHref(href, page + 1) : undefined}
        aria-disabled={page >= total ? "true" : undefined}
        onclick={() => (page = Math.min(total, page + 1))}
      />
    </li>
  </ul>
</nav>
