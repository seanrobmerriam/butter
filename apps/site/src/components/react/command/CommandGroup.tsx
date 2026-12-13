import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CommandGroupProps {
  heading?: string;
}

export interface CommandGroupSlots {
  children?: ReactNode;
}

export type CommandGroupAttributes = Omit<ComponentPropsWithRef<"div">, "heading" | "children">;

export default function CommandGroup({
  heading,
  children,
  className,
  style,
  ...attributes
}: CommandGroupProps & CommandGroupSlots & CommandGroupAttributes) {
  return (
    <div
      className={cx(
        "overflow-hidden p-1 text-foreground [&:not(:has([data-command-item]:not(.hidden)))]:hidden",
        className,
      )}
      data-command-group="true"
      role="group"
      aria-label={heading}
      style={style}
      {...attributes}
    >
      {heading ? (
        <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">{heading}</div>
      ) : null}
      {children}
    </div>
  );
}
//# sourceMappingURL=CommandGroup.tsx.map
