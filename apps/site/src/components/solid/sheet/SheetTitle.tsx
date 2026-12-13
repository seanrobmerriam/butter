import { SheetIdsKey } from "./Sheet";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface SheetTitleSlots {
  children?: JSX.Element;
}

export default function SheetTitle(
  props: SheetTitleSlots &
    Omit<ComponentProps<"h2">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const ids = useContext(SheetIdsKey);

  return (
    <h2
      id={ids?.title}
      class={
        props.class
          ? `text-lg font-semibold text-foreground ${props.class}`
          : "text-lg font-semibold text-foreground"
      }
      data-sheet-title="true"
      {...others}
    >
      {props.children}
    </h2>
  );
}
//# sourceMappingURL=SheetTitle.tsx.map
