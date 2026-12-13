import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export type AvatarSize = "sm" | "default" | "lg";

export interface AvatarProps {
  size?: AvatarSize;
}

export interface AvatarSlots {
  children?: ReactNode;
}

export type AvatarAttributes = Omit<ComponentPropsWithRef<"span">, "size" | "children">;

const sizeStyles: Record<AvatarSize, string> = { sm: "size-8", default: "size-10", lg: "size-12" };

export default function Avatar({
  size = "default",
  children,
  className,
  style,
  ...attributes
}: AvatarProps & AvatarSlots & AvatarAttributes) {
  return (
    <span
      className={cx(
        "relative flex shrink-0 overflow-hidden rounded-full",
        sizeStyles[size],
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=Avatar.tsx.map
