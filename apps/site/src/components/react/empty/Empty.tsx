import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface EmptySlots {
  children?: ReactNode;
}

export type EmptyAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function Empty({
  children,
  className,
  style,
  ...attributes
}: EmptySlots & EmptyAttributes) {
  return (
    <div
      className={cx(
        "flex w-full flex-col items-center justify-center gap-3 py-8 px-4 text-center",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=Empty.tsx.map
