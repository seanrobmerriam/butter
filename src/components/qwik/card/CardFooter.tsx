import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      class={[
        "flex items-center p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0",
        className,
      ]}
      data-slot="card-footer"
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=CardFooter.tsx.map
