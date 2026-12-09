import { type CSSProperties, type ClassList, type PropsOf, component$ } from "@qwik.dev/core";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  /** A purely visual separator, hidden from assistive technology. */
  decorative?: boolean;
}

export default component$<
  SeparatorProps &
    Omit<PropsOf<"div">, "orientation" | "decorative" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ orientation = "horizontal", decorative = true, class: className, style, ...attributes }) => {
  return (
    <div
      class={[
        "not-prose shrink-0 bg-border",
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className,
      ]}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=Separator.tsx.map
