import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface InputGroupTextSlots {
  children?: ReactNode;
}

export type InputGroupTextAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function InputGroupText({
  children,
  className,
  style,
  ...attributes
}: InputGroupTextSlots & InputGroupTextAttributes) {
  return (
    <span
      className={cx(
        "inline-flex items-center text-sm text-muted-foreground select-none",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=InputGroupText.tsx.map
