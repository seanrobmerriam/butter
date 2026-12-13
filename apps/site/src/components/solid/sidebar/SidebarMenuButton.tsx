import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";

export interface SidebarMenuButtonProps {
  /** Renders the button as a link. */
  href?: string;
  isActive?: boolean;
  type?: "button" | "submit" | "reset";
}

export interface SidebarMenuButtonSlots {
  children?: JSX.Element;
}

export default function SidebarMenuButton(
  rawProps: SidebarMenuButtonProps &
    SidebarMenuButtonSlots &
    Omit<
      Omit<
        ComponentProps<"a"> & ComponentProps<"button">,
        keyof JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
      > &
        JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>,
      "href" | "isActive" | "type" | "children" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { isActive: false, type: "button" } satisfies Partial<SidebarMenuButtonProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["href", "isActive", "type", "children", "ref", "class"]);

  return (
    <Dynamic
      component={props.href ? "a" : "button"}
      href={(props.href ? "a" : "button") === "a" ? props.href : undefined}
      type={props.href ? undefined : props.type}
      class={cx(
        "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium outline-none transition-colors",
        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        props.isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : null,
        "[&_svg]:size-4 [&_svg]:shrink-0",
        props.class,
      )}
      data-sidebar-menu-button="true"
      data-active={props.isActive ? "true" : undefined}
      aria-current={props.isActive && props.href ? "page" : undefined}
      ref={(element: HTMLElementTagNameMap["a" | "button"]) => {
        if (typeof props.ref === "function") props.ref(element);
      }}
      {...others}
    >
      {props.children}
    </Dynamic>
  );
}
//# sourceMappingURL=SidebarMenuButton.tsx.map
