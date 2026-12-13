import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export type PaginationLinkSize = "sm" | "default" | "lg";

export interface PaginationLinkProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
  isActive?: boolean;
  size?: PaginationLinkSize;
  /** Square link sized for a single icon or page number (matches Button's iconOnly). */
  iconOnly?: boolean;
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

export default component$<
  PaginationLinkProps &
    Omit<
      PropsOf<"a"> & PropsOf<"button">,
      "href" | "isActive" | "size" | "iconOnly" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    href,
    isActive = false,
    size = "default",
    iconOnly = true,
    class: className,
    style,
    ...attributes
  }) => {
    const Tag = href ? "a" : "button";

    return (
      <>
        <Tag
          href={Tag === "a" ? href : undefined}
          type={href ? undefined : "button"}
          aria-current={isActive ? "page" : undefined}
          class={[
            "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium cursor-pointer",
            "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "disabled:pointer-events-none disabled:opacity-50",
            isActive
              ? "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
              : "hover:bg-accent hover:text-accent-foreground",
            iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size],
            className,
          ]}
          style={style}
          {...attributes}
        >
          <Slot />
        </Tag>
      </>
    );
  },
);
//# sourceMappingURL=PaginationLink.tsx.map
