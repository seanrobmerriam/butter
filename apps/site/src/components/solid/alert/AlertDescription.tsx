import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface AlertDescriptionSlots {
  children?: JSX.Element;
}

export default function AlertDescription(
  props: AlertDescriptionSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `mt-1 text-muted-foreground text-sm [&_p]:leading-relaxed ${props.class}`
          : "mt-1 text-muted-foreground text-sm [&_p]:leading-relaxed"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=AlertDescription.tsx.map
