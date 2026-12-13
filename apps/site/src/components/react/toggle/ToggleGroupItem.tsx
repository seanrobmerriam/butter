import { cx } from "../_unframework/cx";
import { type ToggleGroupContext, ToggleGroupContextKey, ToggleGroupValueKey } from "./ToggleGroup";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface ToggleGroupItemProps {
  value: string;
  /** Defaults to the group's. */
  variant?: ToggleVariant;
  /** Defaults to the group's. */
  size?: ToggleSize;
  disabled?: boolean;
}

export interface ToggleGroupItemSlots {
  children?: ReactNode;
}

export type ToggleGroupItemAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "value" | "variant" | "size" | "disabled" | "children"
>;

export default function ToggleGroupItem({
  value,
  variant,
  size,
  disabled = false,
  children,
  className,
  style,
  ...attributes
}: ToggleGroupItemProps & ToggleGroupItemSlots & ToggleGroupItemAttributes) {
  const none = useMemo((): string[] => [], []);
  const pressedValues = use(ToggleGroupValueKey) ?? refObject(none);
  const alone = useMemo((): ToggleGroupContext | undefined => undefined, []);
  const group = use(ToggleGroupContextKey) ?? refObject(alone);
  const pressed = useMemo(() => pressedValues.value.includes(value), [pressedValues, value]);

  return (
    <button
      type="button"
      data-toggle-group-item="true"
      data-value={value}
      data-state={pressed ? "on" : "off"}
      aria-pressed={pressed ? "true" : "false"}
      disabled={disabled || (group.value?.disabled ?? false)}
      className={cx(
        toggleBase,
        toggleVariants[variant ?? group.value?.variant ?? "default"],
        toggleSizes[size ?? group.value?.size ?? "default"],
        "rounded-md",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </button>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=ToggleGroupItem.tsx.map
