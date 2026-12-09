import { FieldIdsKey } from "./Field";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface FieldDescriptionSlots {
  children?: JSX.Element;
}

export default function FieldDescription(
  props: FieldDescriptionSlots &
    Omit<ComponentProps<"p">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const ids = useContext(FieldIdsKey);

  return (
    <p
      id={ids?.description}
      class={
        props.class
          ? `text-sm text-muted-foreground ${props.class}`
          : "text-sm text-muted-foreground"
      }
      data-field-description="true"
      {...others}
    >
      {props.children}
    </p>
  );
}
//# sourceMappingURL=FieldDescription.tsx.map
