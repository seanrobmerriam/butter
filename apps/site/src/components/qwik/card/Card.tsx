import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export type CardSize = "default" | "sm";

export interface CardProps {
  size?: CardSize;
}

export default component$<
  CardProps &
    Omit<PropsOf<"div">, "size" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ size = "default", class: className, style, ...attributes }) => {
  return (
    <div
      class={["rounded-lg border bg-card text-card-foreground", className]}
      data-slot="card"
      data-size={size}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=Card.tsx.map
