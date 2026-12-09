import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface EmptyDescriptionSlots {
  children?: ReactNode;
}

export type EmptyDescriptionAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function EmptyDescription({
  children,
  className,
  style,
  ...attributes
}: EmptyDescriptionSlots & EmptyDescriptionAttributes) {
  return (
    <div
      className={cx("text-sm text-muted-foreground max-w-xs text-balance", className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=EmptyDescription.tsx.map
