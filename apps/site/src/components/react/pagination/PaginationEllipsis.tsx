import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { MoreHorizontalIcon } from "../icon/icons";
import type { ComponentPropsWithRef } from "react";

export type PaginationEllipsisAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function PaginationEllipsis({
  className,
  style,
  ...attributes
}: PaginationEllipsisAttributes) {
  return (
    <span
      className={cx("flex size-9 items-center justify-center", className)}
      style={style}
      {...attributes}
    >
      <HugeIcon icon={MoreHorizontalIcon} className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
//# sourceMappingURL=PaginationEllipsis.tsx.map
