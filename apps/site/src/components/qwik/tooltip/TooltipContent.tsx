import { type FloatingSide, floatingClasses } from "../lib/floating";
import { TooltipContentIdKey, TooltipOpenKey } from "./Tooltip";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface TooltipContentProps {
  side?: FloatingSide;
}

export default component$<
  TooltipContentProps &
    Omit<PropsOf<"div">, "side" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ side = "top", class: className, style, ...attributes }) => {
  const closed = useComputed$(() => false);
  const open = useContext(TooltipOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const id = useContext(TooltipContentIdKey, (provided?) => provided);

  return (
    <div
      id={id}
      class={[
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md whitespace-nowrap m-1",
        floatingClasses(side, "center"),
        open.value ? null : "invisible",
        className,
      ]}
      data-tooltip-content="true"
      data-side={side}
      data-state={open.value ? "open" : "closed"}
      role="tooltip"
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=TooltipContent.tsx.map
