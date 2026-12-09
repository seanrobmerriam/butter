import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface AvatarFallbackSlots {
  children?: JSX.Element;
}

export default function AvatarFallback(
  props: AvatarFallbackSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      class={
        props.class
          ? `flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground text-sm font-medium ${props.class}`
          : "flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground text-sm font-medium"
      }
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=AvatarFallback.tsx.map
