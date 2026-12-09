import { focusEdge } from "../lib/dom";
import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type Signal,
  Slot,
  component$,
  useComputed$,
  useContext,
  useSignal,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style" | "ref"> & {
    class?: ClassList;
    style?: CSSProperties;
    ref?: Signal<Element | undefined>;
  }
>(({ class: className, style, ref, ...attributes }) => {
  const closed = useComputed$(() => false);
  const open = useContext(AlertDialogOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const ids = useContext(AlertDialogIdsKey, (provided?) => provided);
  const content = useSignal<HTMLDivElement>();

  const wrapTo = $((edge: "first" | "last") => {
    focusEdge(content.value ?? null, edge);
  });

  return (
    <div
      ref={(element) => {
        content.value = element;
        if (ref) ref.value = element;
      }}
      id={ids?.content}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={ids?.title}
      aria-describedby={ids?.description}
      tabIndex={-1}
      data-alert-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      class={[
        "fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 border bg-background shadow-lg rounded-lg text-balance focus:outline-none",
        open.value ? "grid" : "hidden",
        className,
      ]}
      style={style}
      {...attributes}
    >
      <span
        tabIndex={0}
        aria-hidden="true"
        data-focus-guard="true"
        onFocus$={() => wrapTo("last")}
      />
      <Slot />
      <span
        tabIndex={0}
        aria-hidden="true"
        data-focus-guard="true"
        onFocus$={() => wrapTo("first")}
      />
    </div>
  );
});
//# sourceMappingURL=AlertDialogContent.tsx.map
