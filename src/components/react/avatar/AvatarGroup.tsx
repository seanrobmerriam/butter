import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
} from "react";
import "./AvatarGroup.uf.tsx.css";

export type AvatarGroupSize = "sm" | "default" | "lg";

export interface AvatarGroupProps {
  /** Shows at most this many avatars (1 to 12), then a "+N" for the rest. */
  max?: number;
  size?: AvatarGroupSize;
}

export interface AvatarGroupSlots {
  children?: ReactNode;
}

export type AvatarGroupAttributes = Omit<ComponentPropsWithRef<"div">, "max" | "size" | "children">;

const overflowSizes: Record<AvatarGroupSize, string> = {
  sm: "size-8 text-xs",
  default: "size-10 text-sm",
  lg: "size-12 text-base",
};

export default function AvatarGroup({
  max,
  size = "default",
  children,
  className,
  style,
  ref,
  ...attributes
}: AvatarGroupProps & AvatarGroupSlots & AvatarGroupAttributes) {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const countRef = useRef(count);
  const overflow = useMemo(
    () => (max !== undefined && max > 0 ? Math.max(0, count - max) : 0),
    [max, count],
  );

  const onMount = useEffectEvent(() => {
    const avatars = root.current?.querySelectorAll(":scope > :not([data-avatar-overflow])");
    countRef.current = avatars?.length ?? 0;
    setCount(countRef.current);
  });
  useEffect(() => {
    onMount();
  }, []);

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <div
      ref={rootRef}
      className={cx("flex -space-x-3", className)}
      data-avatar-group="true"
      data-max={max}
      data-size={size}
      style={style}
      data-uf-ca572059=""
      {...attributes}
    >
      {children}
      {overflow > 0 ? (
        <span
          data-avatar-overflow="true"
          className={cx(
            "relative flex shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted text-muted-foreground font-medium",
            overflowSizes[size],
          )}
          data-uf-ca572059=""
        >
          +{overflow}
        </span>
      ) : null}
    </div>
  );
}
//# sourceMappingURL=AvatarGroup.tsx.map
