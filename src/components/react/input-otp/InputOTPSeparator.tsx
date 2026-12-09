import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { CircleIcon } from "../icon/icons";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface InputOTPSeparatorSlots {
  children?: ReactNode;
}

export type InputOTPSeparatorAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function InputOTPSeparator({
  children,
  className,
  style,
  ...attributes
}: InputOTPSeparatorSlots & InputOTPSeparatorAttributes) {
  return (
    <div
      className={cx("flex items-center justify-center text-muted-foreground", className)}
      role="separator"
      aria-orientation="vertical"
      data-otp-separator="true"
      style={style}
      {...attributes}
    >
      {children ?? <HugeIcon icon={CircleIcon} className="size-4" />}
    </div>
  );
}
//# sourceMappingURL=InputOTPSeparator.tsx.map
