import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface BreadcrumbPageSlots {
  children?: JSX.Element;
}

export default function BreadcrumbPage(
  props: BreadcrumbPageSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      class={
        props.class ? `font-normal text-foreground ${props.class}` : "font-normal text-foreground"
      }
      role="link"
      aria-disabled="true"
      aria-current="page"
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=BreadcrumbPage.tsx.map
