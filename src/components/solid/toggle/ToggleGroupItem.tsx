import { cx } from "../_unframework/cx";
import { ToggleGroupContextKey, ToggleGroupValueKey } from "./ToggleGroup";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface ToggleGroupItemProps {
  value: string;
  /** Defaults to the group's. */
  variant?: ToggleVariant;
  /** Defaults to the group's. */
  size?: ToggleSize;
  disabled?: boolean;
}

export interface ToggleGroupItemSlots {
  children?: JSX.Element;
}

export default function ToggleGroupItem(
  rawProps: ToggleGroupItemProps &
    ToggleGroupItemSlots &
    Omit<
      ComponentProps<"button">,
      "value" | "variant" | "size" | "disabled" | "children" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ disabled: false } satisfies Partial<ToggleGroupItemProps>, rawProps);
  const [, others] = splitProps(props, [
    "value",
    "variant",
    "size",
    "disabled",
    "children",
    "class",
  ]);

  const none = createMemo((): string[] => []);
  const pressedValues = useContext(ToggleGroupValueKey) ?? {
    get value() {
      return none();
    },
  };
  const group = useContext(ToggleGroupContextKey);
  const pressed = createMemo(() => pressedValues.value.includes(props.value));

  return (
    <button
      type="button"
      data-toggle-group-item="true"
      data-value={props.value}
      data-state={pressed() ? "on" : "off"}
      aria-pressed={pressed() ? "true" : "false"}
      disabled={props.disabled || (group?.disabled ?? false)}
      class={cx(
        toggleBase,
        toggleVariants[props.variant ?? group?.variant ?? "default"],
        toggleSizes[props.size ?? group?.size ?? "default"],
        "rounded-md",
        props.class,
      )}
      {...others}
    >
      {props.children}
    </button>
  );
}
//# sourceMappingURL=ToggleGroupItem.tsx.map
