import HugeIcon from "../icon/HugeIcon";
import { MoreHorizontalIcon } from "../icon/icons";
import { type CSSProperties, type ClassList, type PropsOf, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"span">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      class={["flex size-9 items-center justify-center", className]}
      style={style}
      {...attributes}
    >
      <HugeIcon icon={MoreHorizontalIcon} class={["size-4"]} />
      <span class="sr-only">More</span>
    </span>
  );
});
//# sourceMappingURL=BreadcrumbEllipsis.tsx.map
