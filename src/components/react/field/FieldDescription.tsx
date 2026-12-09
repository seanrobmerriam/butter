import { cx } from "../_unframework/cx";
import { FieldIdsKey } from "./Field";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface FieldDescriptionSlots {
  children?: ReactNode;
}

export type FieldDescriptionAttributes = Omit<ComponentPropsWithRef<"p">, "children">;

export default function FieldDescription({
  children,
  className,
  style,
  ...attributes
}: FieldDescriptionSlots & FieldDescriptionAttributes) {
  const ids = use(FieldIdsKey);

  return (
    <p
      id={ids?.description}
      className={cx("text-sm text-muted-foreground", className)}
      data-field-description="true"
      style={style}
      {...attributes}
    >
      {children}
    </p>
  );
}
//# sourceMappingURL=FieldDescription.tsx.map
