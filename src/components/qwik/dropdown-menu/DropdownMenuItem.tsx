import { destructiveItem, itemBase } from "../lib/menu-styles";
import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface DropdownMenuItemProps {
  /** Renders the item as a link. */
  href?: string;
  disabled?: boolean;
  destructive?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

export default component$<
  DropdownMenuItemProps &
    Omit<
      PropsOf<"a"> & PropsOf<"button">,
      "href" | "disabled" | "destructive" | "inset" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    href,
    disabled = false,
    destructive = false,
    inset = false,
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
          disabled={Tag === "button" ? (href ? undefined : disabled) : undefined}
          aria-disabled={href && disabled ? "true" : undefined}
          role="menuitem"
          tabIndex={-1}
          data-menu-item="true"
          data-disabled={disabled ? "" : undefined}
          class={[itemBase, destructive ? destructiveItem : null, inset ? "pl-8" : null, className]}
          style={style}
          {...attributes}
        >
          <Slot />
        </Tag>
      </>
    );
  },
);
//# sourceMappingURL=DropdownMenuItem.tsx.map
