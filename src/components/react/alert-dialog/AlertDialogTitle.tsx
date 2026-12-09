import { cx } from "../_unframework/cx";
import { AlertDialogIdsKey } from "./AlertDialog";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface AlertDialogTitleSlots {
  children?: ReactNode;
}

export type AlertDialogTitleAttributes = Omit<ComponentPropsWithRef<"h2">, "children">;

export default function AlertDialogTitle({
  children,
  className,
  style,
  ...attributes
}: AlertDialogTitleSlots & AlertDialogTitleAttributes) {
  const ids = use(AlertDialogIdsKey);

  return (
    <h2
      id={ids?.title}
      className={cx("text-lg font-semibold", className)}
      data-alert-dialog-title="true"
      style={style}
      {...attributes}
    >
      {children}
    </h2>
  );
}
//# sourceMappingURL=AlertDialogTitle.tsx.map
