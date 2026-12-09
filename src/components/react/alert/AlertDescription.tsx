import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AlertDescriptionSlots {
  children?: ReactNode;
}

export type AlertDescriptionAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function AlertDescription({
  children,
  className,
  style,
  ...attributes
}: AlertDescriptionSlots & AlertDescriptionAttributes) {
  return (
    <div
      className={cx("mt-1 text-muted-foreground text-sm [&_p]:leading-relaxed", className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=AlertDescription.tsx.map
