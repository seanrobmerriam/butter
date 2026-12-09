import { type FloatingAlign, type FloatingSide, floatingClasses } from "../lib/floating";
import { PopoverContentIdKey, PopoverOpenKey } from "./Popover";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface PopoverContentProps {
  align?: FloatingAlign;
  side?: FloatingSide;
  /** Pixels between the trigger and the content. */
  sideOffset?: number;
}

export default component$<
  PopoverContentProps &
    Omit<PropsOf<"div">, "align" | "side" | "sideOffset" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(
  ({
    align = "center",
    side = "bottom",
    sideOffset = 4,
    class: className,
    style,
    ...attributes
  }) => {
    const closed = useComputed$(() => false);
    const open = useContext(PopoverOpenKey, (provided?) =>
      provided === undefined ? closed : provided,
    );
    const id = useContext(PopoverContentIdKey, (provided?) => provided);

    return (
      <div
        id={id}
        class={[
          "z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none",
          floatingClasses(side, align),
          open.value ? null : "hidden",
          className,
        ]}
        style={{ margin: `${sideOffset}px`, ...style }}
        data-popover-content="true"
        data-side={side}
        data-align={align}
        data-state={open.value ? "open" : "closed"}
        role="dialog"
        aria-modal="false"
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=PopoverContent.tsx.map
