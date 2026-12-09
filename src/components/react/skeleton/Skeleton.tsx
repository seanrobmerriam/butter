import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef } from "react";

export type SkeletonAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function Skeleton({ className, style, ...attributes }: SkeletonAttributes) {
  return (
    <div
      className={cx("animate-pulse rounded-md bg-muted", className)}
      aria-hidden="true"
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=Skeleton.tsx.map
