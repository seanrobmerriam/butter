import { KeyedFor } from "../_unframework/KeyedFor";
import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, Show, splitProps } from "solid-js";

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
  item?: (props: { item: TimelineItemData; index: number }) => JSX.Element;
}

export default function Timeline(
  props: TimelineProps &
    TimelineSlots &
    Omit<ComponentProps<"ol">, "items" | "item" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["items", "item", "class"]);

  return (
    <ol
      class={props.class ? `flex flex-col ${props.class}` : "flex flex-col"}
      data-timeline="true"
      {...others}
    >
      <KeyedFor each={props.items} by={(item, index) => index}>
        {(item) => (
          <li
            class="relative flex gap-4 pb-8 last:pb-0 before:absolute before:left-[5px] before:top-4 before:h-full before:w-px before:bg-border last:before:hidden"
            data-timeline-item="true"
            data-active={item.value.active ? "" : undefined}
          >
            <span
              class={cx(
                "relative mt-1.5 size-[11px] shrink-0 rounded-full border-2",
                item.value.active ? "border-primary bg-primary" : "border-border bg-background",
              )}
              aria-hidden="true"
            />
            <div class="flex min-w-0 flex-col gap-1">
              {props.item?.({ item: item.value, index: item.index }) ?? (
                <>
                  <Show
                    when={item.value.time ? { item: item.value, time: item.value.time } : undefined}
                  >
                    {(narrowed) => (
                      <time
                        class="text-xs text-muted-foreground"
                        datetime={narrowed().item.datetime}
                        data-timeline-time="true"
                      >
                        {narrowed().time}
                      </time>
                    )}
                  </Show>
                  <h3 class="text-sm font-medium leading-snug" data-timeline-title="true">
                    {item.value.title}
                  </h3>
                  <Show when={item.value.description}>
                    {(description) => (
                      <p class="text-sm text-muted-foreground" data-timeline-description="true">
                        {description()}
                      </p>
                    )}
                  </Show>
                </>
              )}
            </div>
          </li>
        )}
      </KeyedFor>
    </ol>
  );
}
//# sourceMappingURL=Timeline.tsx.map
