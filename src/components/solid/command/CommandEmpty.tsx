import { cx } from "../_unframework/cx";
import { type CommandState, CommandStateKey } from "./Command";
import {
  type ComponentProps,
  type JSX,
  children,
  createMemo,
  splitProps,
  useContext,
} from "solid-js";

export interface CommandEmptySlots {
  children?: JSX.Element;
}

export default function CommandEmpty(
  props: CommandEmptySlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const content = children(() => props.children);
  const empty = createMemo((): CommandState => ({ query: "", active: "", matches: 1 }));
  const state = useContext(CommandStateKey) ?? {
    get value() {
      return empty();
    },
  };

  return (
    <div
      class={cx(
        "py-6 text-center text-sm text-muted-foreground",
        state.value.matches > 0 ? "hidden" : null,
        props.class,
      )}
      data-command-empty="true"
      {...others}
    >
      {content() ?? "No results found."}
    </div>
  );
}
//# sourceMappingURL=CommandEmpty.tsx.map
