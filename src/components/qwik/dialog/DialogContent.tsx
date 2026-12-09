import HugeIcon from "../icon/HugeIcon";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { DialogIdsKey, DialogOpenKey } from "./Dialog";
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
  const open = useContext(DialogOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const ids = useContext(DialogIdsKey, (provided?) => provided);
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
      aria-labelledby={ids?.title}
      aria-describedby={ids?.description}
      tabIndex={-1}
      data-dialog-content="true"
      data-state={open.value ? "open" : "closed"}
      class={[
        "fixed left-[50%] top-[50%] z-50 w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg focus:outline-none",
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
      <button
        type="button"
        data-dialog-close="true"
        class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
      >
        <HugeIcon icon={Cancel01Icon} size={16} />
        <span class="sr-only">Close</span>
      </button>
      <span
        tabIndex={0}
        aria-hidden="true"
        data-focus-guard="true"
        onFocus$={() => wrapTo("first")}
      />
    </div>
  );
});
//# sourceMappingURL=DialogContent.tsx.map
