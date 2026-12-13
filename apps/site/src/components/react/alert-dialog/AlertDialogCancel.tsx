import { cx } from "../_unframework/cx";
import { buttonClasses } from "../button/styles";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AlertDialogCancelProps {
  disabled?: boolean;
}

export interface AlertDialogCancelSlots {
  children?: ReactNode;
}

export type AlertDialogCancelAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "disabled" | "children"
>;

export default function AlertDialogCancel({
  disabled = false,
  children,
  className,
  style,
  ...attributes
}: AlertDialogCancelProps & AlertDialogCancelSlots & AlertDialogCancelAttributes) {
  return (
    <button
      type="button"
      className={cx(buttonClasses("outline", "sm"), className)}
      disabled={disabled}
      data-alert-dialog-cancel="true"
      style={style}
      {...attributes}
    >
      {children}
    </button>
  );
}
//# sourceMappingURL=AlertDialogCancel.tsx.map
