import { cx } from "../_unframework/cx";
import { SheetIdsKey } from "./Sheet";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface SheetTitleSlots {
  children?: ReactNode;
}

export type SheetTitleAttributes = Omit<ComponentPropsWithRef<"h2">, "children">;

export default function SheetTitle({
  children,
  className,
  style,
  ...attributes
}: SheetTitleSlots & SheetTitleAttributes) {
  const ids = use(SheetIdsKey);

  return (
    <h2
      id={ids?.title}
      className={cx("text-lg font-semibold text-foreground", className)}
      data-sheet-title="true"
      style={style}
      {...attributes}
    >
      {children}
    </h2>
  );
}
//# sourceMappingURL=SheetTitle.tsx.map
