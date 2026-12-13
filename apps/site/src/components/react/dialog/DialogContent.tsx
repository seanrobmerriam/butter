import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import HugeIcon from "../icon/HugeIcon";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { DialogIdsKey, DialogOpenKey } from "./Dialog";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo, useRef } from "react";

export interface DialogContentSlots {
  children?: ReactNode;
}

export type DialogContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function DialogContent({
  children,
  className,
  style,
  ref,
  ...attributes
}: DialogContentSlots & DialogContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(DialogOpenKey) ?? refObject(closed);
  const ids = use(DialogIdsKey);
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
      data-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      className={cx(
        "fixed left-[50%] top-[50%] z-50 w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg focus:outline-none",
        open.value ? "grid" : "hidden",
        className,
      )}
      style={style}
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
      <button
        type="button"
        data-dialog-close="true"
        className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
      >
        <HugeIcon icon={Cancel01Icon} size={16} />
        <span className="sr-only">Close</span>
      </button>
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
//# sourceMappingURL=DialogContent.tsx.map
