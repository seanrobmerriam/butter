import type { ComponentPropsWithRef, ReactNode } from "react";

export interface ContextMenuTriggerSlots {
  children?: ReactNode;
}

export type ContextMenuTriggerAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function ContextMenuTrigger({
  children,
  className,
  style,
  onContextMenu,
  ...attributes
}: ContextMenuTriggerSlots & ContextMenuTriggerAttributes) {
  return (
    <div
      role="presentation"
      data-context-menu-trigger="true"
      onContextMenu={(event) => {
        event.preventDefault();
        onContextMenu?.(event);
      }}
      className={className}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=ContextMenuTrigger.tsx.map
