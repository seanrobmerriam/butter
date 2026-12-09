import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";

export type PaginationLinkSize = "sm" | "default" | "lg";

export interface PaginationLinkProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
  isActive?: boolean;
  size?: PaginationLinkSize;
  /** Square link sized for a single icon or page number (matches Button's iconOnly). */
  iconOnly?: boolean;
}

export interface PaginationLinkSlots {
  children?: JSX.Element;
}

const sizeStyles: Record<PaginationLinkSize, string> = {
  sm: "h-8 px-3 text-xs",
  default: "h-9 px-4 py-2",
  lg: "h-10 px-8",
};
const iconOnlySizeStyles: Record<PaginationLinkSize, string> = {
  sm: "size-8 text-xs",
  default: "size-9",
  lg: "size-10",
};

export default function PaginationLink(
  rawProps: PaginationLinkProps &
    PaginationLinkSlots &
    Omit<
      Omit<
        ComponentProps<"a"> & ComponentProps<"button">,
        keyof JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
      > &
        JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>,
      "href" | "isActive" | "size" | "iconOnly" | "children" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { isActive: false, size: "default", iconOnly: true } satisfies Partial<PaginationLinkProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "href",
    "isActive",
    "size",
    "iconOnly",
    "children",
    "ref",
    "class",
  ]);

  return (
    <Dynamic
      component={props.href ? "a" : "button"}
      href={(props.href ? "a" : "button") === "a" ? props.href : undefined}
      type={props.href ? undefined : "button"}
      aria-current={props.isActive ? "page" : undefined}
      class={cx(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium cursor-pointer",
        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        props.isActive
          ? "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
          : "hover:bg-accent hover:text-accent-foreground",
        props.iconOnly ? iconOnlySizeStyles[props.size] : sizeStyles[props.size],
        props.class,
      )}
      ref={(element: HTMLElementTagNameMap["a" | "button"]) => {
        if (typeof props.ref === "function") props.ref(element);
      }}
      {...others}
    >
      {props.children}
    </Dynamic>
  );
}
//# sourceMappingURL=PaginationLink.tsx.map
