import { cx } from "../_unframework/cx";
import { CommandIdKey } from "./Command";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface CommandListSlots {
  children?: ReactNode;
}

export type CommandListAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CommandList({
  children,
  className,
  style,
  ...attributes
}: CommandListSlots & CommandListAttributes) {
  const base = use(CommandIdKey) ?? "";

  return (
    <div
      id={`${base}-list`}
      className={cx("max-h-[300px] overflow-y-auto overflow-x-hidden", className)}
      data-command-list="true"
      role="listbox"
      aria-label="Suggestions"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CommandList.tsx.map
