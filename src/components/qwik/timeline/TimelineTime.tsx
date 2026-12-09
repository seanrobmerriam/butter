import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface TimelineTimeProps {
  datetime?: string;
}

export default component$<
  TimelineTimeProps &
    Omit<PropsOf<"time">, "datetime" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ datetime, class: className, style, ...attributes }) => {
  return (
    <time
      class={["text-xs text-muted-foreground", className]}
      dateTime={datetime}
      data-timeline-time="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </time>
  );
});
//# sourceMappingURL=TimelineTime.tsx.map
