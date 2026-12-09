import { DialogIdsKey } from "./Dialog";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface DialogDescriptionSlots {
  children?: JSX.Element;
}

export default function DialogDescription(
  props: DialogDescriptionSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const ids = useContext(DialogIdsKey);

  return (
    <div
      id={ids?.description}
      class={
        props.class
          ? `text-sm text-muted-foreground ${props.class}`
          : "text-sm text-muted-foreground"
      }
      data-dialog-description="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=DialogDescription.tsx.map
