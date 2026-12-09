import { cx } from "../_unframework/cx";
import { buttonClasses } from "../button/styles";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AlertDialogActionProps {
  variant?: "default" | "destructive";
  disabled?: boolean;
}

export interface AlertDialogActionSlots {
  children?: ReactNode;
}

export type AlertDialogActionAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "variant" | "disabled" | "children"
>;

export default function AlertDialogAction({
  variant = "default",
  disabled = false,
  children,
  className,
  style,
  ...attributes
}: AlertDialogActionProps & AlertDialogActionSlots & AlertDialogActionAttributes) {
  return (
    <button
      type="button"
      className={cx(buttonClasses(variant, "sm"), className)}
      disabled={disabled}
      data-alert-dialog-action="true"
      style={style}
      {...attributes}
    >
      {children}
    </button>
  );
}
//# sourceMappingURL=AlertDialogAction.tsx.map
