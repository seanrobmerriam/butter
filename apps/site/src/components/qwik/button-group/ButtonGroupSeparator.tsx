import { type CSSProperties, type ClassList, type PropsOf, component$ } from "@qwik.dev/core";

export type ButtonGroupSeparatorOrientation = "horizontal" | "vertical";

export interface ButtonGroupSeparatorProps {
  orientation?: ButtonGroupSeparatorOrientation;
}

export default component$<
  ButtonGroupSeparatorProps &
    Omit<PropsOf<"div">, "orientation" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ orientation = "vertical", class: className, style, ...attributes }) => {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      class={[
        "bg-border self-stretch",
        orientation === "horizontal" ? "h-px w-full" : "w-px",
        className,
      ]}
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=ButtonGroupSeparator.tsx.map
