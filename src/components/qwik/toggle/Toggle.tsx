import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  Slot,
  component$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface ToggleProps {
  variant?: ToggleVariant;
  size?: ToggleSize;
  disabled?: boolean;
}

export interface ToggleModels {
  pressed?: boolean;
  onPressedChange$?: QRL<(pressed: boolean) => void>;
}

export default component$<
  ToggleProps &
    ToggleModels &
    Omit<
      PropsOf<"button">,
      "variant" | "size" | "disabled" | "pressed" | "onPressedChange$" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    variant = "default",
    size = "default",
    disabled = false,
    pressed: pressedProp,
    onPressedChange$,
    class: className,
    style,
    onClick$,
    ...attributes
  }) => {
    const pressedLocal = useSignal<boolean>(false);
    const pressed = useComputed$(() =>
      pressedProp === undefined ? pressedLocal.value : pressedProp,
    );

    const setPressed = $(async (next: boolean) => {
      if (pressedProp === undefined) pressedLocal.value = next;
      await onPressedChange$?.(next);
    });

    return (
      <button
        type="button"
        data-toggle="true"
        data-state={pressed.value ? "on" : "off"}
        aria-pressed={pressed.value ? "true" : "false"}
        disabled={disabled}
        class={[toggleBase, toggleVariants[variant], toggleSizes[size], "rounded-md", className]}
        onClick$={[$(() => setPressed(!pressed.value)), onClick$]}
        style={style}
        {...attributes}
      >
        <Slot />
      </button>
    );
  },
);
//# sourceMappingURL=Toggle.tsx.map
