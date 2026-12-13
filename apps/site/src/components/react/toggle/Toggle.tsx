import { cx } from "../_unframework/cx";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export interface ToggleProps {
  variant?: ToggleVariant;
  size?: ToggleSize;
  disabled?: boolean;
}

export interface ToggleModels {
  pressed?: boolean;
  onPressedChange?: (value: boolean) => void;
}

export interface ToggleSlots {
  children?: ReactNode;
}

export type ToggleAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "variant" | "size" | "disabled" | "pressed" | "onPressedChange" | "children"
>;

export default function Toggle({
  variant = "default",
  size = "default",
  disabled = false,
  pressed: pressedProp,
  onPressedChange,
  children,
  className,
  style,
  onClick,
  ...attributes
}: ToggleProps & ToggleModels & ToggleSlots & ToggleAttributes) {
  const [localPressed, setLocalPressed] = useState<{ value: boolean }>({ value: false });
  const pressed = pressedProp === undefined ? localPressed.value : pressedProp;
  const pressedRef = useRef(pressed);

  useLayoutEffect(() => {
    pressedRef.current = pressed;
  });

  return (
    <button
      type="button"
      data-toggle="true"
      data-state={pressed ? "on" : "off"}
      aria-pressed={pressed ? "true" : "false"}
      disabled={disabled}
      className={cx(
        toggleBase,
        toggleVariants[variant],
        toggleSizes[size],
        "rounded-md",
        className,
      )}
      onClick={(event) => {
        pressedRef.current = !pressedRef.current;
        setLocalPressed({ value: pressedRef.current });
        onPressedChange?.(pressedRef.current);
        onClick?.(event);
      }}
      style={style}
      {...attributes}
    >
      {children}
    </button>
  );
}
//# sourceMappingURL=Toggle.tsx.map
