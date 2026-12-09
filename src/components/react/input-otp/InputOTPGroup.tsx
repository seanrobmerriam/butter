import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface InputOTPGroupSlots {
  children?: ReactNode;
}

export type InputOTPGroupAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function InputOTPGroup({
  children,
  className,
  style,
  ...attributes
}: InputOTPGroupSlots & InputOTPGroupAttributes) {
  return (
    <div
      className={cx(
        "flex items-center [&>[data-otp-slot-wrapper]:not(:first-child):not(:last-child)_[data-otp-slot]]:rounded-none [&>[data-otp-slot-wrapper]:first-child:not(:last-child)_[data-otp-slot]]:rounded-r-none [&>[data-otp-slot-wrapper]:last-child:not(:first-child)_[data-otp-slot]]:rounded-l-none [&>[data-otp-slot-wrapper]:not(:first-child)_[data-otp-slot]]:-ml-px",
        className,
      )}
      data-otp-group="true"
      role="group"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=InputOTPGroup.tsx.map
