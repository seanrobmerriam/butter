import { cx } from "../_unframework/cx";
import { NavigationMenuActiveKey } from "./NavigationMenu";
import { NavigationMenuItemIdKey } from "./NavigationMenuItem";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface NavigationMenuTriggerSlots {
  children?: ReactNode;
}

export type NavigationMenuTriggerAttributes = Omit<ComponentPropsWithRef<"button">, "children">;

export default function NavigationMenuTrigger({
  children,
  className,
  style,
  ...attributes
}: NavigationMenuTriggerSlots & NavigationMenuTriggerAttributes) {
  const none = useMemo((): string | null => null, []);
  const active = use(NavigationMenuActiveKey) ?? refObject(none);
  const item = use(NavigationMenuItemIdKey) ?? "";
  const open = useMemo(() => active.value !== null && active.value === item, [active, item]);

  return (
    <button
      type="button"
      className={cx(
        "group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground",
        className,
      )}
      data-navigation-menu-trigger="true"
      data-state={open ? "open" : "closed"}
      aria-expanded={open ? "true" : "false"}
      aria-controls={`${item}-content`}
      style={style}
      {...attributes}
    >
      {children}
      <svg
        className="size-3 transition-transform duration-200 group-data-[state=open]:rotate-180"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=NavigationMenuTrigger.tsx.map
