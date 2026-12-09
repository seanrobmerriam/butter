<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ArrowRight01Icon } from "../icon/icons";

  export interface BreadcrumbItemData {
    label: string;
    /** Links the item; the last item is the current page and never links. */
    href?: string;
  }

  export interface BreadcrumbProps {
    items: BreadcrumbItemData[];
  }
</script>

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["nav"],
    "items" | "item" | "separator" | "children" | "class" | "style" | "ref"
  > &
    BreadcrumbProps & {
      item?: Snippet<[{ item: BreadcrumbItemData; index: number; current: boolean }]>;
      separator?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["nav"] | null;
    };

  let {
    items,
    item: itemSnippet,
    separator,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<nav aria-label="breadcrumb" class={className} {style} bind:this={ref} {...attributes}>
  <ol
    class="flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5"
  >
    {#each items as item, index (index)}
      <li class="inline-flex items-center gap-1.5">
        {#if index > 0}
          <span role="presentation" aria-hidden="true" class="[&amp;>svg]:size-3.5">
            {#if separator}{@render separator()}{:else}<HugeIcon icon={ArrowRight01Icon} />{/if}
          </span>
        {/if}{#if itemSnippet}{@render itemSnippet({ item, index, current: index === items.length - 1 })}{:else}{#if index === items.length - 1}<span
          role="link"
          aria-disabled="true"
          aria-current="page"
          class="font-normal text-foreground"
        >{item.label}</span>{:else if item.href}<a
          href={item.href}
          class="transition-colors hover:text-foreground"
        >{item.label}</a>{:else}<span>{item.label}</span>{/if}{/if}
      </li>
    {/each}
  </ol>
</nav>
