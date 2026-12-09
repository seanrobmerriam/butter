import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { focusEdge } from "../lib/dom";
import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo, useRef } from "react";

export interface AlertDialogContentSlots {
  children?: ReactNode;
}

export type AlertDialogContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function AlertDialogContent({
  children,
  className,
  style,
  ref,
  ...attributes
}: AlertDialogContentSlots & AlertDialogContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(AlertDialogOpenKey) ?? refObject(closed);
  const ids = use(AlertDialogIdsKey);
  const content = useRef<HTMLDivElement>(null);

  function wrapTo(edge: "first" | "last") {
    focusEdge(content.current, edge);
  }

  const rootRef = useMemo(() => mergeRefs(content, ref), [content, ref]);

  return (
    <div
      ref={rootRef}
      id={ids?.content}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={ids?.title}
      aria-describedby={ids?.description}
      tabIndex={-1}
      data-alert-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      className={cx(
        "fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 border bg-background shadow-lg rounded-lg text-balance focus:outline-none",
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
//# sourceMappingURL=AlertDialogContent.tsx.map
