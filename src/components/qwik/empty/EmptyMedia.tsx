import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface EmptyMediaProps {
  variant?: "default" | "icon";
}

export default component$<
  EmptyMediaProps &
    Omit<PropsOf<"div">, "variant" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ variant = "default", class: className, style, ...attributes }) => {
  return (
    <div
      class={[
        "flex items-center justify-center",
        variant === "icon"
          ? "rounded-full bg-muted/60 p-2.5 [&_svg]:size-5 [&_svg]:text-muted-foreground"
          : null,
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=EmptyMedia.tsx.map
