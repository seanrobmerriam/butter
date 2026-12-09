import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      class={[
        "text-sm font-medium [[data-state=completed]_&]:text-primary [[data-state=active]_&]:text-foreground [[data-state=upcoming]_&]:text-muted-foreground",
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=StepperTitle.tsx.map
