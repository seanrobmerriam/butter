import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, createSignal, splitProps } from "solid-js";

export interface AvatarImageProps {
  src: string;
  alt: string;
}

export default function AvatarImage(
  props: AvatarImageProps &
    Omit<ComponentProps<"img">, "src" | "alt" | "style" | "onError"> & {
      style?: JSX.CSSProperties;
      onError?: Extract<ComponentProps<"img">["onError"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["src", "alt", "class", "onError"]);

  const [failed, setFailed] = createSignal(false);

  return (
    <img
      src={props.src}
      alt={props.alt}
      class={cx(
        "absolute inset-0 aspect-square h-full w-full object-cover z-10",
        failed() ? "hidden" : null,
        props.class,
      )}
      onError={(event) => {
        setFailed(true);
        props.onError?.(event);
      }}
      {...others}
    />
  );
}
//# sourceMappingURL=AvatarImage.tsx.map
