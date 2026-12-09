import { cx } from "../_unframework/cx";
import { AlertDialogIdsKey } from "./AlertDialog";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface AlertDialogDescriptionSlots {
  children?: ReactNode;
}

export type AlertDialogDescriptionAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function AlertDialogDescription({
  children,
  className,
  style,
  ...attributes
}: AlertDialogDescriptionSlots & AlertDialogDescriptionAttributes) {
  const ids = use(AlertDialogIdsKey);

  return (
    <div
      id={ids?.description}
      className={cx("text-sm text-muted-foreground", className)}
      data-alert-dialog-description="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=AlertDialogDescription.tsx.map
