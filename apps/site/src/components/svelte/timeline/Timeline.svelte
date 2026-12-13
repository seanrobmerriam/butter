<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  export interface TimelineItemData {
    title: string;
    /** The time as shown. */
    time?: string;
    /** The time as an ISO string, for the <time> element. */
    datetime?: string;
    description?: string;
    /** Marks the current step — fills the dot with the primary color */
    active?: boolean;
  }

  export interface TimelineProps {
    items: TimelineItemData[];
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { ClassValue, HTMLOlAttributes } from "svelte/elements";

  type Props = Omit<HTMLOlAttributes, "items" | "item" | "children" | "class" | "style" | "ref"> &
    TimelineProps & {
      item?: Snippet<[{ item: TimelineItemData; index: number }]>;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["ol"] | null;
    };

  let {
    items,
    item: itemSnippet,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<ol
  class={["flex flex-col", className]}
  data-timeline="true"
  {style}
  bind:this={ref}
  {...attributes}
>
  {#each items as item, index (index)}
    <li
      class="relative flex gap-4 pb-8 last:pb-0 before:absolute before:left-[5px] before:top-4 before:h-full before:w-px before:bg-border last:before:hidden"
      data-timeline-item="true"
      data-active={item.active ? "" : undefined}
    >
      <span
        class={["relative mt-1.5 size-[11px] shrink-0 rounded-full border-2", item.active ? "border-primary bg-primary" : "border-border bg-background"]}
        aria-hidden="true"
      ></span
      ><div class="flex min-w-0 flex-col gap-1">
        {#if itemSnippet}{@render itemSnippet({ item, index })}{:else}{#if item.time}<time
          class="text-xs text-muted-foreground"
          datetime={item.datetime}
          data-timeline-time="true"
        >{item.time}</time>{/if}<h3
          class="text-sm font-medium leading-snug"
          data-timeline-title="true"
        >{item.title}</h3>{#if item.description}<p
          class="text-sm text-muted-foreground"
          data-timeline-description="true"
        >{item.description}</p>{/if}{/if}
      </div>
    </li>
  {/each}
</ol>
