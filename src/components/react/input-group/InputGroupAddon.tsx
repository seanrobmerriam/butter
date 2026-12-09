import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end";

export interface InputGroupAddonProps {
  /** Where the addon sits: beside the input (`inline-*`) or above/below a textarea (`block-*`). */
  align?: InputGroupAddonAlign;
}

export interface InputGroupAddonSlots {
  children?: ReactNode;
}

export type InputGroupAddonAttributes = Omit<ComponentPropsWithRef<"div">, "align" | "children">;

export default function InputGroupAddon({
  align = "inline-start",
  children,
  className,
  style,
  ...attributes
}: InputGroupAddonProps & InputGroupAddonSlots & InputGroupAddonAttributes) {
  return (
    <div
      className={cx(
        "flex items-center gap-1 text-muted-foreground",
        align === "inline-start" || align === "inline-end" ? "px-3" : "px-3 py-2",
        className,
      )}
      data-input-group-addon="true"
      data-align={align}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=InputGroupAddon.tsx.map
