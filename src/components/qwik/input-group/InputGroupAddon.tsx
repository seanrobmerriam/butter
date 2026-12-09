import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end";

export interface InputGroupAddonProps {
  /** Where the addon sits: beside the input (`inline-*`) or above/below a textarea (`block-*`). */
  align?: InputGroupAddonAlign;
}

export default component$<
  InputGroupAddonProps &
    Omit<PropsOf<"div">, "align" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ align = "inline-start", class: className, style, ...attributes }) => {
  return (
    <div
      class={[
        "flex items-center gap-1 text-muted-foreground",
        align === "inline-start" || align === "inline-end" ? "px-3" : "px-3 py-2",
        className,
      ]}
      data-input-group-addon="true"
      data-align={align}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=InputGroupAddon.tsx.map
