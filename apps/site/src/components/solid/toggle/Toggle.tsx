import { cx } from "../_unframework/cx";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import { type ComponentProps, type JSX, createSignal, mergeProps, splitProps } from "solid-js";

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
  children?: JSX.Element;
}

export default function Toggle(
  rawProps: ToggleProps &
    ToggleModels &
    ToggleSlots &
    Omit<
      ComponentProps<"button">,
      "variant" | "size" | "disabled" | "children" | "pressed" | "style" | "onClick"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"button">["onClick"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { variant: "default", size: "default", disabled: false } satisfies Partial<ToggleProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "variant",
    "size",
    "disabled",
    "children",
    "pressed",
    "onPressedChange",
    "class",
    "onClick",
  ]);

  const [localPressed, setLocalPressed] = createSignal<boolean>(false);
  const pressed = () => (props.pressed === undefined ? localPressed() : props.pressed);

  function setPressed(next: boolean) {
    setLocalPressed(next);
    props.onPressedChange?.(next);
  }

  return (
    <button
      type="button"
      data-toggle="true"
      data-state={pressed() ? "on" : "off"}
      aria-pressed={pressed() ? "true" : "false"}
      disabled={props.disabled}
      class={cx(
        toggleBase,
        toggleVariants[props.variant],
        toggleSizes[props.size],
        "rounded-md",
        props.class,
      )}
      onClick={(event) => {
        setPressed(!pressed());
        props.onClick?.(event);
      }}
      {...others}
    >
      {props.children}
    </button>
  );
}
//# sourceMappingURL=Toggle.tsx.map
