import { cx } from "../_unframework/cx";
import { ownTarget } from "../lib/dom";
import type { ToggleSize, ToggleVariant } from "./styles";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

export interface ToggleGroupContext {
  variant: ToggleVariant;
  size: ToggleSize;
  disabled: boolean;
}

export interface ToggleGroupProps {
  /** `single` presses at most one item; `multiple` any number. */
  type?: "single" | "multiple";
  variant?: ToggleVariant;
  size?: ToggleSize;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  /** The items pressed at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

export interface ToggleGroupModels {
  value?: string[];
  onValueChange?: (value: string[]) => void;
}

export interface ToggleGroupSlots {
  children?: JSX.Element;
}

export const ToggleGroupValueKey = createContext<{ readonly value: string[] }>();

export const ToggleGroupContextKey = createContext<{
  readonly value: ToggleGroupContext | undefined;
}>();

const joined = {
  horizontal:
    "flex-row items-center [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-r-none [&>*:last-child:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:-ml-px",
  vertical:
    "flex-col items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-b-none [&>*:last-child:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:-mt-px",
};
const scope = "[data-toggle-group]";

export default function ToggleGroup(
  rawProps: ToggleGroupProps &
    ToggleGroupModels &
    ToggleGroupSlots &
    Omit<
      ComponentProps<"div">,
      | "type"
      | "variant"
      | "size"
      | "orientation"
      | "disabled"
      | "defaultValue"
      | "children"
      | "value"
      | "style"
      | "onClick"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
    },
) {
  const defaults: Required<
    Pick<
      ToggleGroupProps,
      "type" | "variant" | "size" | "orientation" | "disabled" | "defaultValue"
    >
  > = {
    type: "single",
    variant: "default",
    size: "default",
    orientation: "horizontal",
    disabled: false,
    defaultValue: [],
  };
  const props = mergeProps(defaults, rawProps);
  const [, others] = splitProps(props, [
    "type",
    "variant",
    "size",
    "orientation",
    "disabled",
    "defaultValue",
    "children",
    "value",
    "onValueChange",
    "class",
    "onClick",
  ]);

  const [localValue, setLocalValue] = createSignal<string[]>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string[]) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const pressed = createMemo(() => value() ?? props.defaultValue);
  const context = createMemo((): ToggleGroupContext | undefined => ({
    variant: props.variant,
    size: props.size,
    disabled: props.disabled,
  }));

  function onClick(event: MouseEvent) {
    const item = ownTarget(event.target, event.currentTarget, "[data-toggle-group-item]", scope);
    const itemValue = item?.dataset["value"];
    if (itemValue === undefined || item?.hasAttribute("disabled")) return;
    const current = pressed();
    if (current.includes(itemValue)) setValue(current.filter((v) => v !== itemValue));
    else setValue(props.type === "single" ? [itemValue] : [...current, itemValue]);
  }

  return (
    <ToggleGroupValueKey.Provider
      value={{
        get value() {
          return pressed();
        },
      }}
    >
      <ToggleGroupContextKey.Provider
        value={{
          get value() {
            return context();
          },
        }}
      >
        <div
          role="presentation"
          class={props.class ? `contents ${props.class}` : "contents"}
          onClick={(event) => {
            onClick(event);
            props.onClick?.(event);
          }}
          {...others}
        >
          <div
            role="group"
            data-toggle-group="true"
            data-type={props.type}
            data-orientation={props.orientation}
            data-disabled={props.disabled ? "true" : undefined}
            class={cx("inline-flex", joined[props.orientation])}
          >
            {props.children}
          </div>
        </div>
      </ToggleGroupContextKey.Provider>
    </ToggleGroupValueKey.Provider>
  );
}
//# sourceMappingURL=ToggleGroup.tsx.map
