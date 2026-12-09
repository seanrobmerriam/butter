import HugeIcon from "../icon/HugeIcon";
import { MoreHorizontalIcon } from "../icon/icons";
import { type ComponentProps, type JSX, splitProps } from "solid-js";

export default function BreadcrumbEllipsis(
  props: Omit<ComponentProps<"span">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class"]);

  return (
    <span
      role="presentation"
      aria-hidden="true"
      class={
        props.class
          ? `flex size-9 items-center justify-center ${props.class}`
          : "flex size-9 items-center justify-center"
      }
      {...others}
    >
      <HugeIcon icon={MoreHorizontalIcon} class="size-4" />
      <span class="sr-only">More</span>
    </span>
  );
}
//# sourceMappingURL=BreadcrumbEllipsis.tsx.map
