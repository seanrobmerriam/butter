import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { focusEdge } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo, useRef } from "react";

export interface CommandDialogContentSlots {
  children?: ReactNode;
}

export type CommandDialogContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CommandDialogContent({
  children,
  className,
  style,
  ref,
  ...attributes
}: CommandDialogContentSlots & CommandDialogContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(CommandDialogOpenKey) ?? refObject(closed);
  const ids = use(CommandDialogIdsKey);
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
      aria-label="Command palette"
      tabIndex={-1}
      data-command-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      className={cx(
        "fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border bg-popover shadow-lg focus:outline-none",
        open.value ? null : "hidden",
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
//# sourceMappingURL=CommandDialogContent.tsx.map
