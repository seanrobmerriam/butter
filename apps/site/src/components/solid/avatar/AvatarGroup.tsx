import { cx } from "../_unframework/cx";
import {
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  createSignal,
  mergeProps,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";
import "./AvatarGroup.uf.tsx.css";

export type AvatarGroupSize = "sm" | "default" | "lg";

export interface AvatarGroupProps {
  /** Shows at most this many avatars (1 to 12), then a "+N" for the rest. */
  max?: number;
  size?: AvatarGroupSize;
}

export interface AvatarGroupSlots {
  children?: JSX.Element;
}

const overflowSizes: Record<AvatarGroupSize, string> = {
  sm: "size-8 text-xs",
  default: "size-10 text-sm",
  lg: "size-12 text-base",
};

export default function AvatarGroup(
  rawProps: AvatarGroupProps &
    AvatarGroupSlots &
    Omit<ComponentProps<"div">, "max" | "size" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps({ size: "default" } satisfies Partial<AvatarGroupProps>, rawProps);
  const [, others] = splitProps(props, ["max", "size", "children", "class"]);

  let root: HTMLDivElement | null = null;
  const [count, setCount] = createSignal(0);
  const overflow = createMemo(() =>
    props.max !== undefined && props.max > 0 ? Math.max(0, count() - props.max) : 0,
  );

  onMount(() => {
    const avatars = root?.querySelectorAll(":scope > :not([data-avatar-overflow])");
    setCount(avatars?.length ?? 0);
  });

  return (
    <div
      ref={(element) => {
        root = element;
        onCleanup(() => {
          root = null;
        });
      }}
      class={props.class ? `flex -space-x-3 ${props.class}` : "flex -space-x-3"}
      data-avatar-group="true"
      data-max={props.max}
      data-size={props.size}
      data-uf-ca572059=""
      {...others}
    >
      {props.children}
      <Show when={overflow() > 0}>
        <span
          data-avatar-overflow="true"
          class={cx(
            "relative flex shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted text-muted-foreground font-medium",
            overflowSizes[props.size],
          )}
          data-uf-ca572059=""
        >
          +{overflow()}
        </span>
      </Show>
    </div>
  );
}
//# sourceMappingURL=AvatarGroup.tsx.map
