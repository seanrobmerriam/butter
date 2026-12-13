import HugeIcon from "../icon/HugeIcon";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { SheetDurationKey, SheetIdsKey, SheetOpenKey } from "./Sheet";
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

export type SheetSide = "top" | "right" | "bottom" | "left";

export interface SheetContentProps {
  side?: SheetSide;
  /** Detach the panel from the screen edges with margins and rounded corners */
  floating?: boolean;
  showCloseButton?: boolean;
}

const sideStyles: Record<SheetSide, string> = {
  top: "inset-x-0 top-0 border-b",
  right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
  bottom: "inset-x-0 bottom-0 border-t",
  left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
};
const floatingSideStyles: Record<SheetSide, string> = {
  top: "inset-x-2 top-2 rounded-lg border",
  right: "inset-y-2 right-2 w-3/4 rounded-lg border sm:max-w-sm",
  bottom: "inset-x-2 bottom-2 rounded-lg border",
  left: "inset-y-2 left-2 w-3/4 rounded-lg border sm:max-w-sm",
};
const closedStyles: Record<SheetSide, string> = {
  top: "hidden -translate-y-full",
  right: "hidden translate-x-full",
  bottom: "hidden translate-y-full",
  left: "hidden -translate-x-full",
};
const openStyles: Record<SheetSide, string> = {
  top: "translate-y-0 starting:-translate-y-full",
  right: "translate-x-0 starting:translate-x-full",
  bottom: "translate-y-0 starting:translate-y-full",
  left: "translate-x-0 starting:-translate-x-full",
};

export default component$<
  SheetContentProps &
    Omit<PropsOf<"div">, "side" | "floating" | "showCloseButton" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(
  ({
    side = "right",
    floating = false,
    showCloseButton = true,
    class: className,
    style,
    ref,
    ...attributes
  }) => {
    const closed = useComputed$(() => false);
    const open = useContext(SheetOpenKey, (provided?) =>
      provided === undefined ? closed : provided,
    );
    const standard = useComputed$(() => 500);
    const duration = useContext(SheetDurationKey, (provided?) =>
      provided === undefined ? standard : provided,
    );
    const ids = useContext(SheetIdsKey, (provided?) => provided);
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
        inert={!open.value}
        data-sheet-content="true"
        data-side={side}
        data-state={open.value ? "open" : "closed"}
        class={[
          "fixed z-50 gap-4 bg-background p-6 shadow-lg focus:outline-none",
          "transition-[translate,display] transition-discrete ease-in-out motion-reduce:transition-none",
          floating ? floatingSideStyles[side] : sideStyles[side],
          open.value ? openStyles[side] : closedStyles[side],
          className,
        ]}
        style={{ transitionDuration: `${duration.value}ms`, ...style }}
        {...attributes}
      >
        <span
          tabIndex={0}
          aria-hidden="true"
          data-focus-guard="true"
          onFocus$={() => wrapTo("last")}
        />
        <Slot />
        <>
          {showCloseButton ? (
            <button
              type="button"
              data-sheet-close="true"
              class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
            >
              <HugeIcon icon={Cancel01Icon} class={["size-4"]} />
              <span class="sr-only">Close</span>
            </button>
          ) : null}
        </>
        <span
          tabIndex={0}
          aria-hidden="true"
          data-focus-guard="true"
          onFocus$={() => wrapTo("first")}
        />
      </div>
    );
  },
);
//# sourceMappingURL=SheetContent.tsx.map
