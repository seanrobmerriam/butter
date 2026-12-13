import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface KbdGroupSlots {
  children?: ReactNode;
}

export type KbdGroupAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function KbdGroup({
  children,
  className,
  style,
  ...attributes
}: KbdGroupSlots & KbdGroupAttributes) {
  return (
    <span className={cx("inline-flex items-center gap-1", className)} style={style} {...attributes}>
      {children}
    </span>
  );
}
//# sourceMappingURL=KbdGroup.tsx.map
