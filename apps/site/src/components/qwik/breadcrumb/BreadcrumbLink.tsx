import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface BreadcrumbLinkProps {
  href: string;
}

export default component$<
  BreadcrumbLinkProps &
    Omit<PropsOf<"a">, "href" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ href, class: className, style, ...attributes }) => {
  return (
    <a
      href={href}
      class={["transition-colors hover:text-foreground", className]}
      style={style}
      {...attributes}
    >
      <Slot />
    </a>
  );
});
//# sourceMappingURL=BreadcrumbLink.tsx.map
