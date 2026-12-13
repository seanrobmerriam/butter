import { cx } from "../_unframework/cx";
import { type CommandState, CommandStateKey } from "./Command";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface CommandEmptySlots {
  children?: ReactNode;
}

export type CommandEmptyAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CommandEmpty({
  children,
  className,
  style,
  ...attributes
}: CommandEmptySlots & CommandEmptyAttributes) {
  const empty = useMemo((): CommandState => ({ query: "", active: "", matches: 1 }), []);
  const state = use(CommandStateKey) ?? refObject(empty);

  return (
    <div
      className={cx(
        "py-6 text-center text-sm text-muted-foreground",
        state.value.matches > 0 ? "hidden" : null,
        className,
      )}
      data-command-empty="true"
      style={style}
      {...attributes}
    >
      {children ?? "No results found."}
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
//# sourceMappingURL=CommandEmpty.tsx.map
