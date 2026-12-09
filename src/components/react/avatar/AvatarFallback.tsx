import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AvatarFallbackSlots {
  children?: ReactNode;
}

export type AvatarFallbackAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function AvatarFallback({
  children,
  className,
  style,
  ...attributes
}: AvatarFallbackSlots & AvatarFallbackAttributes) {
  return (
    <span
      className={cx(
        "flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground text-sm font-medium",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=AvatarFallback.tsx.map
