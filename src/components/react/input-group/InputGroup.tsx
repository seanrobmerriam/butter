import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";
import "./InputGroup.uf.tsx.css";

export type InputGroupLayout = "inline" | "block";

export interface InputGroupProps {
  /** `inline` lays the parts out in a row (for InputGroupInput), `block` in a column (for InputGroupTextarea). */
  layout?: InputGroupLayout;
}

export interface InputGroupSlots {
  children?: ReactNode;
}

export type InputGroupAttributes = Omit<ComponentPropsWithRef<"div">, "layout" | "children">;

export default function InputGroup({
  layout = "inline",
  children,
  className,
  style,
  ...attributes
}: InputGroupProps & InputGroupSlots & InputGroupAttributes) {
  return (
    <div
      className={cx(
        "relative flex min-w-0 rounded-md border border-input bg-background",
        layout === "inline" ? "flex-row items-stretch" : "flex-col",
        className,
      )}
      data-input-group="true"
      data-layout={layout}
      style={style}
      data-uf-7301953d=""
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=InputGroup.tsx.map
