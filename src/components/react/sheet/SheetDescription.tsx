import { cx } from "../_unframework/cx";
import { SheetIdsKey } from "./Sheet";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface SheetDescriptionSlots {
  children?: ReactNode;
}

export type SheetDescriptionAttributes = Omit<ComponentPropsWithRef<"p">, "children">;

export default function SheetDescription({
  children,
  className,
  style,
  ...attributes
}: SheetDescriptionSlots & SheetDescriptionAttributes) {
  const ids = use(SheetIdsKey);

  return (
    <p
      id={ids?.description}
      className={cx("text-sm text-muted-foreground", className)}
      data-sheet-description="true"
      style={style}
      {...attributes}
    >
      {children}
    </p>
  );
}
//# sourceMappingURL=SheetDescription.tsx.map
