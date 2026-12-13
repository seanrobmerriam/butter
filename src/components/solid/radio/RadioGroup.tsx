import { cx } from "../_unframework/cx";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

export interface RadioGroupContext {
  name: string;
  disabled: boolean;
}

export interface RadioGroupProps {
  name: string;
  /** The option checked at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  orientation?: "horizontal" | "vertical";
}

export interface RadioGroupModels {
  value?: string;
  onValueChange?: (value: string) => void;
}

export interface RadioGroupSlots {
  children?: JSX.Element;
}

export const RadioGroupValueKey = createContext<{ readonly value: string }>();

export const RadioGroupContextKey = createContext<{
  readonly value: RadioGroupContext | undefined;
}>();

export default function RadioGroup(
  rawProps: RadioGroupProps &
    RadioGroupModels &
    RadioGroupSlots &
    Omit<
      ComponentProps<"div">,
      | "name"
      | "defaultValue"
      | "disabled"
      | "required"
      | "orientation"
      | "children"
      | "value"
      | "style"
      | "onChange"
    > & {
      style?: JSX.CSSProperties;
      onChange?: Extract<ComponentProps<"div">["onChange"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    {
      defaultValue: "",
      disabled: false,
      required: false,
      orientation: "vertical",
    } satisfies Partial<RadioGroupProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "name",
    "defaultValue",
    "disabled",
    "required",
    "orientation",
    "children",
    "value",
    "onValueChange",
    "class",
    "onChange",
  ]);

  const [localValue, setLocalValue] = createSignal<string>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const checked = createMemo(() => value() ?? props.defaultValue);
  const context = createMemo((): RadioGroupContext | undefined => ({
    name: props.name,
    disabled: props.disabled,
  }));

  function onChange(event: Event) {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.type === "radio" && target.name === props.name)
      setValue(target.value);
  }

  return (
    <RadioGroupValueKey.Provider
      value={{
        get value() {
          return checked();
        },
      }}
    >
      <RadioGroupContextKey.Provider
        value={{
          get value() {
            return context();
          },
        }}
      >
        <div
          role="radiogroup"
          aria-required={props.required ? "true" : "false"}
          aria-orientation={props.orientation}
          data-radio-group="true"
          data-disabled={props.disabled ? "true" : undefined}
          class={cx(
            "grid gap-2",
            props.orientation === "horizontal" ? "grid-flow-col auto-cols-max" : null,
            props.class,
          )}
          onChange={(event) => {
            onChange(event);
            props.onChange?.(event);
          }}
          {...others}
        >
          {props.children}
        </div>
      </RadioGroupContextKey.Provider>
    </RadioGroupValueKey.Provider>
  );
}
//# sourceMappingURL=RadioGroup.tsx.map
