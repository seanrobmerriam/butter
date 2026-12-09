import { SheetIdsKey } from "./Sheet";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface SheetDescriptionSlots {
  children?: JSX.Element;
}

export default function SheetDescription(
  props: SheetDescriptionSlots &
    Omit<ComponentProps<"p">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const ids = useContext(SheetIdsKey);

  return (
    <p
      id={ids?.description}
      class={
        props.class
          ? `text-sm text-muted-foreground ${props.class}`
          : "text-sm text-muted-foreground"
      }
      data-sheet-description="true"
      {...others}
    >
      {props.children}
    </p>
  );
}
//# sourceMappingURL=SheetDescription.tsx.map
