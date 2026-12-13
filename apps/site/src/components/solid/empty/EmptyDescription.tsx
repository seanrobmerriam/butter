import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface EmptyDescriptionSlots {
  children?: JSX.Element;
}

export default function EmptyDescription(
  props: EmptyDescriptionSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `text-sm text-muted-foreground max-w-xs text-balance ${props.class}`
          : "text-sm text-muted-foreground max-w-xs text-balance"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=EmptyDescription.tsx.map
