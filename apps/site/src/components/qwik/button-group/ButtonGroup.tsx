import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupProps {
  orientation?: ButtonGroupOrientation;
}

const orientationStyles: Record<ButtonGroupOrientation, string> = {
  horizontal: [
    "flex-row",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-r-none",
    "[&>*:last-child:not(:first-child)]:rounded-l-none",
    "[&>*:not(:first-child)]:-ml-px",
  ].join(" "),
  vertical: [
    "flex-col",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-b-none",
    "[&>*:last-child:not(:first-child)]:rounded-t-none",
    "[&>*:not(:first-child)]:-mt-px",
  ].join(" "),
};

export default component$<
  ButtonGroupProps &
    Omit<PropsOf<"div">, "orientation" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ orientation = "horizontal", class: className, style, ...attributes }) => {
  return (
    <div
      role="group"
      class={["inline-flex", orientationStyles[orientation], className]}
      data-orientation={orientation}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=ButtonGroup.tsx.map
