import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { DialogIdsKey, DialogOpenKey } from "./Dialog";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  onCleanup,
  splitProps,
  useContext,
} from "solid-js";

export interface DialogContentSlots {
  children?: JSX.Element;
}

export default function DialogContent(
  props: DialogContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const closed = createMemo(() => false);
  const open = useContext(DialogOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const ids = useContext(DialogIdsKey);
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
      aria-labelledby={ids?.title}
      aria-describedby={ids?.description}
      tabindex="-1"
      data-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      class={cx(
        "fixed left-[50%] top-[50%] z-50 w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg focus:outline-none",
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
      <button
        type="button"
        data-dialog-close="true"
        class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
      >
        <HugeIcon icon={Cancel01Icon} size={16} />
        <span class="sr-only">Close</span>
      </button>
      <span
        tabindex="0"
        aria-hidden="true"
        data-focus-guard="true"
        onFocus={() => wrapTo("first")}
      />
    </div>
  );
}
//# sourceMappingURL=DialogContent.tsx.map
