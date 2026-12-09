import { type CommandState, CommandStateKey } from "./Command";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const empty = useComputed$((): CommandState => ({ query: "", active: "", matches: 1 }));
  const state = useContext(CommandStateKey, (provided?) =>
    provided === undefined ? empty : provided,
  );

  return (
    <div
      class={[
        "py-6 text-center text-sm text-muted-foreground",
        state.value.matches > 0 ? "hidden" : null,
        className,
      ]}
      data-command-empty="true"
      style={style}
      {...attributes}
    >
      <Slot>No results found.</Slot>
    </div>
  );
});
//# sourceMappingURL=CommandEmpty.tsx.map
