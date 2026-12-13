import {
  type CSSProperties,
  type ClassList,
  type JSXOutput,
  type PropsOf,
  type QRL,
  component$,
} from "@qwik.dev/core";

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

export interface TimelineSlots {
  item$?: QRL<(props: { item: TimelineItemData; index: number }) => JSXOutput>;
}

export default component$<
  TimelineProps &
    TimelineSlots &
    Omit<PropsOf<"ol">, "items" | "item$" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ items, item$, class: className, style, ...attributes }) => {
  return (
    <ol class={["flex flex-col", className]} data-timeline="true" style={style} {...attributes}>
      {items.map((item, index) => (
        <li
          key={index}
          class="relative flex gap-4 pb-8 last:pb-0 before:absolute before:left-[5px] before:top-4 before:h-full before:w-px before:bg-border last:before:hidden"
          data-timeline-item="true"
          data-active={item.active ? "" : undefined}
        >
          <span
            class={[
              "relative mt-1.5 size-[11px] shrink-0 rounded-full border-2",
              item.active ? "border-primary bg-primary" : "border-border bg-background",
            ]}
            aria-hidden="true"
          />
          <div class="flex min-w-0 flex-col gap-1">
            {item$?.({ item, index }) ?? (
              <>
                <>
                  {item.time ? (
                    <time
                      class="text-xs text-muted-foreground"
                      dateTime={item.datetime}
                      data-timeline-time="true"
                    >
                      {item.time}
                    </time>
                  ) : null}
                </>
                <h3 class="text-sm font-medium leading-snug" data-timeline-title="true">
                  {item.title}
                </h3>
                {item.description ? (
                  <p class="text-sm text-muted-foreground" data-timeline-description="true">
                    {item.description}
                  </p>
                ) : null}
              </>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
});
//# sourceMappingURL=Timeline.tsx.map
