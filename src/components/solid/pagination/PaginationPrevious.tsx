import HugeIcon from "../icon/HugeIcon";
import { ArrowLeft01Icon } from "../icon/icons";
import { type ComponentProps, type JSX, children, splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";

export interface PaginationPreviousProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
}

export interface PaginationPreviousSlots {
  children?: JSX.Element;
}

export default function PaginationPrevious(
  props: PaginationPreviousProps &
    PaginationPreviousSlots &
    Omit<
      Omit<
        ComponentProps<"a"> & ComponentProps<"button">,
        keyof JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
      > &
        JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>,
      "href" | "children" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["href", "children", "ref", "class"]);

  const content = children(() => props.children);
  return (
    <Dynamic
      component={props.href ? "a" : "button"}
      href={(props.href ? "a" : "button") === "a" ? props.href : undefined}
      type={props.href ? undefined : "button"}
      aria-label="Go to previous page"
      class={
        props.class
          ? `inline-flex items-center justify-center gap-1 pl-2.5 pr-4 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground ${props.class}`
          : "inline-flex items-center justify-center gap-1 pl-2.5 pr-4 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground"
      }
      ref={(element: HTMLElementTagNameMap["a" | "button"]) => {
        if (typeof props.ref === "function") props.ref(element);
      }}
      {...others}
    >
      <HugeIcon icon={ArrowLeft01Icon} class="size-4" />
      <span>{content() ?? "Previous"}</span>
    </Dynamic>
  );
}
//# sourceMappingURL=PaginationPrevious.tsx.map
