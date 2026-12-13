import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { MoreHorizontalIcon } from "../icon/icons";
import type { ComponentPropsWithRef } from "react";

export type BreadcrumbEllipsisAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function BreadcrumbEllipsis({
  className,
  style,
  ...attributes
}: BreadcrumbEllipsisAttributes) {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={cx("flex size-9 items-center justify-center", className)}
      style={style}
      {...attributes}
    >
      <HugeIcon icon={MoreHorizontalIcon} className="size-4" />
      <span className="sr-only">More</span>
    </span>
  );
}
//# sourceMappingURL=BreadcrumbEllipsis.tsx.map
