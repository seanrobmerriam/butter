import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      class={[
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6 has-[data-slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 [&>[data-slot=card-action]]:self-center [[data-size=sm]_&]:p-4",
        className,
      ]}
      data-slot="card-header"
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=CardHeader.tsx.map
