import { cx } from "../_unframework/cx";
import { DialogIdsKey } from "./Dialog";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface DialogDescriptionSlots {
  children?: ReactNode;
}

export type DialogDescriptionAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function DialogDescription({
  children,
  className,
  style,
  ...attributes
}: DialogDescriptionSlots & DialogDescriptionAttributes) {
  const ids = use(DialogIdsKey);

  return (
    <div
      id={ids?.description}
      className={cx("text-sm text-muted-foreground", className)}
      data-dialog-description="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=DialogDescription.tsx.map
