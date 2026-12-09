import { DialogIdsKey } from "./Dialog";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface DialogTitleSlots {
  children?: JSX.Element;
}

export default function DialogTitle(
  props: DialogTitleSlots &
    Omit<ComponentProps<"h2">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const ids = useContext(DialogIdsKey);

  return (
    <h2
      id={ids?.title}
      class={
        props.class
          ? `text-lg font-semibold leading-none tracking-tight ${props.class}`
          : "text-lg font-semibold leading-none tracking-tight"
      }
      data-dialog-title="true"
      {...others}
    >
      {props.children}
    </h2>
  );
}
//# sourceMappingURL=DialogTitle.tsx.map
