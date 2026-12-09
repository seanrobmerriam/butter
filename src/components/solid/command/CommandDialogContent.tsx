import { cx } from "../_unframework/cx";
import { focusEdge } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  onCleanup,
  splitProps,
  useContext,
} from "solid-js";

export interface CommandDialogContentSlots {
  children?: JSX.Element;
}

export default function CommandDialogContent(
  props: CommandDialogContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const closed = createMemo(() => false);
  const open = useContext(CommandDialogOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const ids = useContext(CommandDialogIdsKey);
  let content: HTMLDivElement | null = null;

  function wrapTo(edge: "first" | "last") {
    focusEdge(content, edge);
  }

  return (
    <div
      ref={(element) => {
        content = element;
        onCleanup(() => {
          content = null;
        });
      }}
      id={ids?.content}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      tabindex="-1"
      data-command-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      class={cx(
        "fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border bg-popover shadow-lg focus:outline-none",
        open.value ? null : "hidden",
        props.class,
      )}
      {...others}
    >
      <span
        tabindex="0"
        aria-hidden="true"
        data-focus-guard="true"
        onFocus={() => wrapTo("last")}
      />
      {props.children}
      <span
        tabindex="0"
        aria-hidden="true"
        data-focus-guard="true"
        onFocus={() => wrapTo("first")}
      />
    </div>
  );
}
//# sourceMappingURL=CommandDialogContent.tsx.map
