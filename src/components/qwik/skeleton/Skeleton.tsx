import { type CSSProperties, type ClassList, type PropsOf, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      class={["animate-pulse rounded-md bg-muted", className]}
      aria-hidden="true"
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=Skeleton.tsx.map
