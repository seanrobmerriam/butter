import { AlertDialogIdsKey } from "./AlertDialog";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface AlertDialogTitleSlots {
  children?: JSX.Element;
}

export default function AlertDialogTitle(
  props: AlertDialogTitleSlots &
    Omit<ComponentProps<"h2">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const ids = useContext(AlertDialogIdsKey);

  return (
    <h2
      id={ids?.title}
      class={props.class ? `text-lg font-semibold ${props.class}` : "text-lg font-semibold"}
      data-alert-dialog-title="true"
      {...others}
    >
      {props.children}
    </h2>
  );
}
//# sourceMappingURL=AlertDialogTitle.tsx.map
