import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import HugeIcon from "../icon/HugeIcon";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { SheetDurationKey, SheetIdsKey, SheetOpenKey } from "./Sheet";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo, useRef } from "react";

export type SheetSide = "top" | "right" | "bottom" | "left";

export interface SheetContentProps {
  side?: SheetSide;
  /** Detach the panel from the screen edges with margins and rounded corners */
  floating?: boolean;
  showCloseButton?: boolean;
}

export interface SheetContentSlots {
  children?: ReactNode;
}

export type SheetContentAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "side" | "floating" | "showCloseButton" | "children"
>;

const sideStyles: Record<SheetSide, string> = {
  top: "inset-x-0 top-0 border-b",
  right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
  bottom: "inset-x-0 bottom-0 border-t",
  left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
};
const floatingSideStyles: Record<SheetSide, string> = {
  top: "inset-x-2 top-2 rounded-lg border",
  right: "inset-y-2 right-2 w-3/4 rounded-lg border sm:max-w-sm",
  bottom: "inset-x-2 bottom-2 rounded-lg border",
  left: "inset-y-2 left-2 w-3/4 rounded-lg border sm:max-w-sm",
};
const closedStyles: Record<SheetSide, string> = {
  top: "hidden -translate-y-full",
  right: "hidden translate-x-full",
  bottom: "hidden translate-y-full",
  left: "hidden -translate-x-full",
};
const openStyles: Record<SheetSide, string> = {
  top: "translate-y-0 starting:-translate-y-full",
  right: "translate-x-0 starting:translate-x-full",
  bottom: "translate-y-0 starting:translate-y-full",
  left: "translate-x-0 starting:-translate-x-full",
};

export default function SheetContent({
  side = "right",
  floating = false,
  showCloseButton = true,
  children,
  className,
  style,
  ref,
  ...attributes
}: SheetContentProps & SheetContentSlots & SheetContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(SheetOpenKey) ?? refObject(closed);
  const standard = useMemo(() => 500, []);
  const duration = use(SheetDurationKey) ?? refObject(standard);
  const ids = use(SheetIdsKey);
  const content = useRef<HTMLDivElement>(null);

  function wrapTo(edge: "first" | "last") {
    focusEdge(content.current, edge);
  }

  const rootRef = useMemo(() => mergeRefs(content, ref), [content, ref]);

  return (
    <div
      ref={rootRef}
      id={ids?.content}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ids?.title}
      aria-describedby={ids?.description}
      tabIndex={-1}
      inert={!open.value}
      data-sheet-content="true"
      data-side={side}
      data-state={open.value ? "open" : "closed"}
      className={cx(
        "fixed z-50 gap-4 bg-background p-6 shadow-lg focus:outline-none",
        "transition-[translate,display] transition-discrete ease-in-out motion-reduce:transition-none",
        floating ? floatingSideStyles[side] : sideStyles[side],
        open.value ? openStyles[side] : closedStyles[side],
        className,
      )}
      style={{ transitionDuration: `${duration.value}ms`, ...style }}
      {...attributes}
    >
      <span
        tabIndex={0}
        aria-hidden="true"
        data-focus-guard="true"
        onFocus={(event) => {
          if (event.target !== event.currentTarget) return;
          wrapTo("last");
        }}
      />
      {children}
      {showCloseButton ? (
        <button
          type="button"
          data-sheet-close="true"
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
        >
          <HugeIcon icon={Cancel01Icon} className="size-4" />
          <span className="sr-only">Close</span>
        </button>
      ) : null}
      <span
        tabIndex={0}
        aria-hidden="true"
        data-focus-guard="true"
        onFocus={(event) => {
          if (event.target !== event.currentTarget) return;
          wrapTo("first");
        }}
      />
    </div>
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
//# sourceMappingURL=SheetContent.tsx.map
