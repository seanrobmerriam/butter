import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div class={["text-xs text-muted-foreground", className]} style={style} {...attributes}>
      <Slot />
    </div>
  );
});
//# sourceMappingURL=StepperDescription.tsx.map
