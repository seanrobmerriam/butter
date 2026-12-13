import { type ComponentProps, type JSX, splitProps } from "solid-js";

export default function Skeleton(
  props: Omit<ComponentProps<"div">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class"]);

  return (
    <div
      class={
        props.class
          ? `animate-pulse rounded-md bg-muted ${props.class}`
          : "animate-pulse rounded-md bg-muted"
      }
      aria-hidden="true"
      {...others}
    />
  );
}
//# sourceMappingURL=Skeleton.tsx.map
