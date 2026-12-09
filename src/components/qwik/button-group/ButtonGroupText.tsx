import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export type ButtonGroupTextSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface ButtonGroupTextProps {
  size?: ButtonGroupTextSize;
}

const sizeStyles: Record<ButtonGroupTextSize, string> = {
  xs: "h-7 px-2.5 text-xs",
  sm: "h-8 px-3 text-xs",
  default: "h-9 px-3 text-sm",
  lg: "h-10 px-4 text-base",
  xl: "h-11 px-5 text-lg",
};

export default component$<
  ButtonGroupTextProps &
    Omit<PropsOf<"span">, "size" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ size = "default", class: className, style, ...attributes }) => {
  return (
    <span
      class={[
        "inline-flex items-center justify-center font-medium text-muted-foreground bg-background border border-input rounded-md",
        sizeStyles[size],
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </span>
  );
});
//# sourceMappingURL=ButtonGroupText.tsx.map
