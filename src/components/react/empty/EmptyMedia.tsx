import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface EmptyMediaProps {
  variant?: "default" | "icon";
}

export interface EmptyMediaSlots {
  children?: ReactNode;
}

export type EmptyMediaAttributes = Omit<ComponentPropsWithRef<"div">, "variant" | "children">;

export default function EmptyMedia({
  variant = "default",
  children,
  className,
  style,
  ...attributes
}: EmptyMediaProps & EmptyMediaSlots & EmptyMediaAttributes) {
  return (
    <div
      className={cx(
        "flex items-center justify-center",
        variant === "icon"
          ? "rounded-full bg-muted/60 p-2.5 [&_svg]:size-5 [&_svg]:text-muted-foreground"
          : null,
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=EmptyMedia.tsx.map
