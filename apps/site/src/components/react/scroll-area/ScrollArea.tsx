import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export interface ScrollAreaProps {
  orientation?: ScrollAreaOrientation;
}

export interface ScrollAreaSlots {
  children?: ReactNode;
}

export type ScrollAreaAttributes = Omit<ComponentPropsWithRef<"div">, "orientation" | "children">;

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

export default function ScrollArea({
  orientation = "vertical",
  children,
  className,
  style,
  ...attributes
}: ScrollAreaProps & ScrollAreaSlots & ScrollAreaAttributes) {
  return (
    <div
      className={cx("relative", overflowStyles[orientation], scrollbarStyles, className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=ScrollArea.tsx.map
