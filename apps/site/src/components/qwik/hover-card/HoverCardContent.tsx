import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { HoverCardContentIdKey, HoverCardOpenKey } from "./HoverCard";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface HoverCardContentProps {
  align?: FloatingAlign;
  side?: "top" | "bottom";
  /** Pixels between the trigger and the card. */
  sideOffset?: number;
}

export default component$<
  HoverCardContentProps &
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
    const open = useContext(HoverCardOpenKey, (provided?) =>
      provided === undefined ? closed : provided,
    );
    const id = useContext(HoverCardContentIdKey, (provided?) => provided);

    return (
      <div
        id={id}
        class={[
          "z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none",
          floatingClasses(side, align),
          open.value ? null : "hidden",
          className,
        ]}
        style={{ margin: `${sideOffset}px 0`, ...style }}
        data-hover-card-content="true"
        data-side={side}
        data-align={align}
        data-state={open.value ? "open" : "closed"}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=HoverCardContent.tsx.map
