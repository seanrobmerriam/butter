import { cx } from "../_unframework/cx";
import { type ToggleGroupContext, ToggleGroupContextKey, ToggleGroupValueKey } from "./ToggleGroup";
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
  const alone = createMemo((): ToggleGroupContext | undefined => undefined);
  const group = useContext(ToggleGroupContextKey) ?? {
    get value() {
      return alone();
    },
  };
  const pressed = createMemo(() => pressedValues.value.includes(props.value));

  return (
    <button
      type="button"
      data-toggle-group-item="true"
      data-value={props.value}
      data-state={pressed() ? "on" : "off"}
      aria-pressed={pressed() ? "true" : "false"}
      disabled={props.disabled || (group.value?.disabled ?? false)}
      class={cx(
        toggleBase,
        toggleVariants[props.variant ?? group.value?.variant ?? "default"],
        toggleSizes[props.size ?? group.value?.size ?? "default"],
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
