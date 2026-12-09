import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export type AvatarSize = "sm" | "default" | "lg";

export interface AvatarProps {
  size?: AvatarSize;
}

const sizeStyles: Record<AvatarSize, string> = { sm: "size-8", default: "size-10", lg: "size-12" };

export default component$<
  AvatarProps &
    Omit<PropsOf<"span">, "size" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ size = "default", class: className, style, ...attributes }) => {
  return (
    <span
      class={["relative flex shrink-0 overflow-hidden rounded-full", sizeStyles[size], className]}
      style={style}
      {...attributes}
    >
      <Slot />
    </span>
  );
});
//# sourceMappingURL=Avatar.tsx.map
