import { cx } from "../_unframework/cx";
import { focusEdge } from "../lib/dom";
import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  onCleanup,
  splitProps,
  useContext,
} from "solid-js";

export interface AlertDialogContentSlots {
  children?: JSX.Element;
}

export default function AlertDialogContent(
  props: AlertDialogContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const closed = createMemo(() => false);
  const open = useContext(AlertDialogOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const ids = useContext(AlertDialogIdsKey);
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
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={ids?.title}
      aria-describedby={ids?.description}
      tabindex="-1"
      data-alert-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      class={cx(
        "fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 border bg-background shadow-lg rounded-lg text-balance focus:outline-none",
        open.value ? "grid" : "hidden",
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
//# sourceMappingURL=AlertDialogContent.tsx.map
