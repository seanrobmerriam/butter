import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export interface ScrollAreaProps {
  orientation?: ScrollAreaOrientation;
}

export interface ScrollAreaSlots {
  children?: JSX.Element;
}

const overflowStyles: Record<ScrollAreaOrientation, string> = {
  vertical: "overflow-y-auto overflow-x-hidden",
  horizontal: "overflow-x-auto overflow-y-hidden",
  both: "overflow-auto",
};
const scrollbarStyles = [
  // Standard properties (Firefox, Chromium 121+)
  "[scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]",
  // WebKit fallback (Safari)
  "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2",
  "[&::-webkit-scrollbar-track]:bg-transparent",
  "[&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full",
].join(" ");

export default function ScrollArea(
  rawProps: ScrollAreaProps &
    ScrollAreaSlots &
    Omit<ComponentProps<"div">, "orientation" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { orientation: "vertical" } satisfies Partial<ScrollAreaProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["orientation", "children", "class"]);

  return (
    <div
      class={cx("relative", overflowStyles[props.orientation], scrollbarStyles, props.class)}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=ScrollArea.tsx.map
