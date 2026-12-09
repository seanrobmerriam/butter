import { CommandIdKey } from "./Command";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const base = useContext(CommandIdKey, (provided?) => (provided === undefined ? "" : provided));

  return (
    <div
      id={`${base}-list`}
      class={["max-h-[300px] overflow-y-auto overflow-x-hidden", className]}
      data-command-list="true"
      role="listbox"
      aria-label="Suggestions"
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=CommandList.tsx.map
