import { cx } from "../_unframework/cx";
import { DialogIdsKey } from "./Dialog";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface DialogTitleSlots {
  children?: ReactNode;
}

export type DialogTitleAttributes = Omit<ComponentPropsWithRef<"h2">, "children">;

export default function DialogTitle({
  children,
  className,
  style,
  ...attributes
}: DialogTitleSlots & DialogTitleAttributes) {
  const ids = use(DialogIdsKey);

  return (
    <h2
      id={ids?.title}
      className={cx("text-lg font-semibold leading-none tracking-tight", className)}
      data-dialog-title="true"
      style={style}
      {...attributes}
    >
      {children}
    </h2>
  );
}
//# sourceMappingURL=DialogTitle.tsx.map
