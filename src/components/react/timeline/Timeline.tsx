import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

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
  renderItem?: (props: { item: TimelineItemData; index: number }) => ReactNode;
}

export type TimelineAttributes = Omit<
  ComponentPropsWithRef<"ol">,
  "items" | "renderItem" | "children"
>;

export default function Timeline({
  items,
  renderItem,
  className,
  style,
  ...attributes
}: TimelineProps & TimelineSlots & TimelineAttributes) {
  return (
    <ol
      className={cx("flex flex-col", className)}
      data-timeline="true"
      style={style}
      {...attributes}
    >
      {items.map((item, index) => (
        <li
          key={index}
          className="relative flex gap-4 pb-8 last:pb-0 before:absolute before:left-[5px] before:top-4 before:h-full before:w-px before:bg-border last:before:hidden"
          data-timeline-item="true"
          data-active={item.active ? "" : undefined}
        >
          <span
            className={cx(
              "relative mt-1.5 size-[11px] shrink-0 rounded-full border-2",
              item.active ? "border-primary bg-primary" : "border-border bg-background",
            )}
            aria-hidden="true"
          />
          <div className="flex min-w-0 flex-col gap-1">
            {renderItem?.({ item, index }) ?? (
              <>
                {item.time ? (
                  <time
                    className="text-xs text-muted-foreground"
                    dateTime={item.datetime}
                    data-timeline-time="true"
                  >
                    {item.time}
                  </time>
                ) : null}
                <h3 className="text-sm font-medium leading-snug" data-timeline-title="true">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="text-sm text-muted-foreground" data-timeline-description="true">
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
}
//# sourceMappingURL=Timeline.tsx.map
