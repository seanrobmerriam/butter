import HugeIcon from "../icon/HugeIcon";
import { MoreHorizontalIcon } from "../icon/icons";
import { type ComponentProps, type JSX, splitProps } from "solid-js";

export default function PaginationEllipsis(
  props: Omit<ComponentProps<"span">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class"]);

  return (
    <span
      class={
        props.class
          ? `flex size-9 items-center justify-center ${props.class}`
          : "flex size-9 items-center justify-center"
      }
      {...others}
    >
      <HugeIcon icon={MoreHorizontalIcon} class="size-4" />
      <span class="sr-only">More pages</span>
    </span>
  );
}
//# sourceMappingURL=PaginationEllipsis.tsx.map
