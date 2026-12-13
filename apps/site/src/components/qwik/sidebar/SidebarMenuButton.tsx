import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface SidebarMenuButtonProps {
  /** Renders the button as a link. */
  href?: string;
  isActive?: boolean;
  type?: "button" | "submit" | "reset";
}

export default component$<
  SidebarMenuButtonProps &
    Omit<PropsOf<"a"> & PropsOf<"button">, "href" | "isActive" | "type" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ href, isActive = false, type = "button", class: className, style, ...attributes }) => {
  const Tag = href ? "a" : "button";

  return (
    <>
      <Tag
        href={Tag === "a" ? href : undefined}
        type={href ? undefined : type}
        class={[
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium outline-none transition-colors",
          "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
          isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : null,
          "[&_svg]:size-4 [&_svg]:shrink-0",
          className,
        ]}
        data-sidebar-menu-button="true"
        data-active={isActive ? "true" : undefined}
        aria-current={isActive && href ? "page" : undefined}
        style={style}
        {...attributes}
      >
        <Slot />
      </Tag>
    </>
  );
});
//# sourceMappingURL=SidebarMenuButton.tsx.map
