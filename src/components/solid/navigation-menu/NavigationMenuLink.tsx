import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export interface NavigationMenuLinkProps {
  href: string;
  /** Top-level style matching NavigationMenuTrigger, for items without a panel */
  variant?: "default" | "trigger";
  active?: boolean;
}

export interface NavigationMenuLinkSlots {
  children?: JSX.Element;
}

export default function NavigationMenuLink(
  rawProps: NavigationMenuLinkProps &
    NavigationMenuLinkSlots &
    Omit<ComponentProps<"a">, "href" | "variant" | "active" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { variant: "default", active: false } satisfies Partial<NavigationMenuLinkProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["href", "variant", "active", "children", "class"]);

  return (
    <a
      href={props.href}
      class={cx(
        props.variant === "trigger"
          ? "inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          : "block select-none rounded-md p-3 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
        props.active ? "bg-accent/50" : null,
        props.class,
      )}
      data-navigation-menu-link="true"
      aria-current={props.active ? "page" : undefined}
      {...others}
    >
      {props.children}
    </a>
  );
}
//# sourceMappingURL=NavigationMenuLink.tsx.map
