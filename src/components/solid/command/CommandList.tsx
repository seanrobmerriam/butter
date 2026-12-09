import { CommandIdKey } from "./Command";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface CommandListSlots {
  children?: JSX.Element;
}

export default function CommandList(
  props: CommandListSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const base = useContext(CommandIdKey) ?? "";

  return (
    <div
      id={`${base}-list`}
      class={
        props.class
          ? `max-h-[300px] overflow-y-auto overflow-x-hidden ${props.class}`
          : "max-h-[300px] overflow-y-auto overflow-x-hidden"
      }
      data-command-list="true"
      role="listbox"
      aria-label="Suggestions"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CommandList.tsx.map
