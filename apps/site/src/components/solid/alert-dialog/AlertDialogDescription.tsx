import { AlertDialogIdsKey } from "./AlertDialog";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface AlertDialogDescriptionSlots {
  children?: JSX.Element;
}

export default function AlertDialogDescription(
  props: AlertDialogDescriptionSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const ids = useContext(AlertDialogIdsKey);

  return (
    <div
      id={ids?.description}
      class={
        props.class
          ? `text-sm text-muted-foreground ${props.class}`
          : "text-sm text-muted-foreground"
      }
      data-alert-dialog-description="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=AlertDialogDescription.tsx.map
