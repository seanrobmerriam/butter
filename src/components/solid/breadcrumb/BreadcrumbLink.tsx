import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface BreadcrumbLinkProps {
  href: string;
}

export interface BreadcrumbLinkSlots {
  children?: JSX.Element;
}

export default function BreadcrumbLink(
  props: BreadcrumbLinkProps &
    BreadcrumbLinkSlots &
    Omit<ComponentProps<"a">, "href" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["href", "children", "class"]);

  return (
    <a
      href={props.href}
      class={
        props.class
          ? `transition-colors hover:text-foreground ${props.class}`
          : "transition-colors hover:text-foreground"
      }
      {...others}
    >
      {props.children}
    </a>
  );
}
//# sourceMappingURL=BreadcrumbLink.tsx.map
