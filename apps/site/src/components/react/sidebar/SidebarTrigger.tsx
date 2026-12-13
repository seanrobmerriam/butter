import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { PanelLeftIcon } from "../icon/icons";
import { requestSidebarToggle } from "./toggle";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SidebarTriggerProps {
  /** The id of the sidebar it toggles; without it, the nearest one. */
  target?: string;
}

export interface SidebarTriggerSlots {
  children?: ReactNode;
}

export type SidebarTriggerAttributes = Omit<ComponentPropsWithRef<"button">, "target" | "children">;

export default function SidebarTrigger({
  target,
  children,
  className,
  style,
  onClick,
  ...attributes
}: SidebarTriggerProps & SidebarTriggerSlots & SidebarTriggerAttributes) {
  return (
    <button
      type="button"
      className={cx(
        "inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      data-sidebar-trigger="true"
      aria-label="Toggle sidebar"
      aria-controls={target}
      onClick={(event) => {
        requestSidebarToggle(event.currentTarget, target);
        onClick?.(event);
      }}
      style={style}
      {...attributes}
    >
      {children ?? <HugeIcon icon={PanelLeftIcon} className="size-4" />}
    </button>
  );
}
//# sourceMappingURL=SidebarTrigger.tsx.map
