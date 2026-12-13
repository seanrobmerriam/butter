import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface DropdownMenuLabelProps {
  /** Indents the label to line up with checkbox and radio items. */
  inset?: boolean;
}

export default component$<
  DropdownMenuLabelProps &
    Omit<PropsOf<"div">, "inset" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ inset = false, class: className, style, ...attributes }) => {
  return (
    <div
      class={["px-2 py-1.5 text-sm font-semibold", inset ? "pl-8" : null, className]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=DropdownMenuLabel.tsx.map
