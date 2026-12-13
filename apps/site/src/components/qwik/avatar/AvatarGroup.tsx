import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type Signal,
  Slot,
  component$,
  useComputed$,
  useSignal,
  useStyles$,
  useVisibleTask$,
} from "@qwik.dev/core";
import styles from "./AvatarGroup.uf.tsx.css?inline";

export type AvatarGroupSize = "sm" | "default" | "lg";

export interface AvatarGroupProps {
  /** Shows at most this many avatars (1 to 12), then a "+N" for the rest. */
  max?: number;
  size?: AvatarGroupSize;
}

const overflowSizes: Record<AvatarGroupSize, string> = {
  sm: "size-8 text-xs",
  default: "size-10 text-sm",
  lg: "size-12 text-base",
};

export default component$<
  AvatarGroupProps &
    Omit<PropsOf<"div">, "max" | "size" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(({ max, size = "default", class: className, style, ref, ...attributes }) => {
  useStyles$(styles);

  const root = useSignal<HTMLDivElement>();
  const count = useSignal(0);
  const overflow = useComputed$(() =>
    max !== undefined && max > 0 ? Math.max(0, count.value - max) : 0,
  );

  useVisibleTask$(
    () => {
      const avatars = root.value?.querySelectorAll(":scope > :not([data-avatar-overflow])");
      count.value = avatars?.length ?? 0;
    },
    { strategy: "document-ready" },
  );

  return (
    <div
      ref={(element) => {
        root.value = element;
        if (ref) ref.value = element;
      }}
      class={["flex -space-x-3", className]}
      data-avatar-group="true"
      data-max={max}
      data-size={size}
      data-uf-ca572059=""
      style={style}
      {...attributes}
    >
      <Slot />
      {overflow.value > 0 ? (
        <span
          data-avatar-overflow="true"
          class={[
            "relative flex shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted text-muted-foreground font-medium",
            overflowSizes[size],
          ]}
          data-uf-ca572059=""
        >
          +{overflow.value}
        </span>
      ) : null}
    </div>
  );
});
//# sourceMappingURL=AvatarGroup.tsx.map
