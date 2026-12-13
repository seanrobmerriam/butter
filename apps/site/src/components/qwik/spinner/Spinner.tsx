import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Loading03Icon } from "../icon/icons";
import { type CSSProperties, type ClassList, type PropsOf, component$ } from "@qwik.dev/core";

export type SpinnerSize = "sm" | "default" | "lg";

export interface SpinnerProps {
  size?: SpinnerSize;
  /** Accessible loading announcement for screen readers */
  label?: string;
  color?: string;
}

const sizeStyles: Record<SpinnerSize, string> = { sm: "size-4", default: "size-6", lg: "size-8" };

export default component$<
  SpinnerProps &
    Omit<PropsOf<typeof HugeIcon>, "size" | "label" | "color" | "class" | "style" | "icon"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ size = "default", label = "Loading", color, class: className, style, ...attributes }) => {
  return (
    <span
      role="status"
      class={["contents", className]}
      {...scopeAttributes(attributes)}
      style={style}
    >
      <HugeIcon
        icon={Loading03Icon}
        color={color}
        class={["animate-spin text-muted-foreground", sizeStyles[size]]}
        {...restAttributes(attributes)}
      />
      <span class="sr-only">{label}</span>
    </span>
  );
});

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttributes(
  attributes: Partial<PropsOf<typeof HugeIcon>>,
): Partial<PropsOf<typeof HugeIcon>> {
  return Object.fromEntries(
    Object.entries(attributes).filter(([key]) => !key.startsWith("data-uf-")),
  );
}
//# sourceMappingURL=Spinner.tsx.map
