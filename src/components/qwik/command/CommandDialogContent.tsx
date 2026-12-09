import { focusEdge } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog";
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
  const open = useContext(CommandDialogOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const ids = useContext(CommandDialogIdsKey, (provided?) => provided);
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
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      tabIndex={-1}
      data-command-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      class={[
        "fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border bg-popover shadow-lg focus:outline-none",
        open.value ? null : "hidden",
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
//# sourceMappingURL=CommandDialogContent.tsx.map
