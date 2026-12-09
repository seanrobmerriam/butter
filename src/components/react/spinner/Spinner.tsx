import { cx } from "../_unframework/cx";
import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Loading03Icon } from "../icon/icons";
import type { ComponentPropsWithRef } from "react";

export type SpinnerSize = "sm" | "default" | "lg";

export interface SpinnerProps {
  size?: SpinnerSize;
  /** Accessible loading announcement for screen readers */
  label?: string;
  color?: string;
}

export type SpinnerAttributes = Omit<
  ComponentPropsWithRef<typeof HugeIcon>,
  "size" | "label" | "color" | "children" | "icon"
>;

const sizeStyles: Record<SpinnerSize, string> = { sm: "size-4", default: "size-6", lg: "size-8" };

export default function Spinner({
  size = "default",
  label = "Loading",
  color,
  className,
  style,
  ...attributes
}: SpinnerProps & SpinnerAttributes) {
  return (
    <span
      role="status"
      className={cx("contents", className)}
      style={style}
      {...scopeAttributes(attributes)}
    >
      <HugeIcon
        icon={Loading03Icon}
        color={color}
        className={cx("animate-spin text-muted-foreground", sizeStyles[size])}
        {...restAttributes(attributes)}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** What the consumer passes, but the scope attributes of its styled parents, which the root keeps. */
function restAttributes<T extends object>(props: T): T {
  const rest = { ...props };
  for (const key of Object.keys(rest)) {
    if (key.startsWith("data-uf-")) Reflect.deleteProperty(rest, key);
  }
  return rest;
}
//# sourceMappingURL=Spinner.tsx.map
