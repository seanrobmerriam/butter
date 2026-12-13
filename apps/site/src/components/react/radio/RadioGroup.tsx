import { cx } from "../_unframework/cx";
import { listen } from "../_unframework/listen";
import { mergeRefs } from "../_unframework/mergeRefs";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  createContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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
  onValueChange?: (value: string | undefined) => void;
}

export interface RadioGroupSlots {
  children?: ReactNode;
}

export type RadioGroupAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "name"
  | "defaultValue"
  | "disabled"
  | "required"
  | "orientation"
  | "value"
  | "onValueChange"
  | "children"
>;

export const RadioGroupValueKey = createContext<{ readonly value: string } | undefined>(undefined);

export const RadioGroupContextKey = createContext<
  { readonly value: RadioGroupContext | undefined } | undefined
>(undefined);

export default function RadioGroup({
  name,
  defaultValue = "",
  disabled = false,
  required = false,
  orientation = "vertical",
  value: valueProp,
  onValueChange,
  children,
  className,
  style,
  ref,
  ...attributes
}: RadioGroupProps & RadioGroupModels & RadioGroupSlots & RadioGroupAttributes) {
  const nameRef = useRef(name);
  useLayoutEffect(() => {
    nameRef.current = name;
  });

  const [localValue, setLocalValue] = useState<{ value: string | undefined }>({ value: undefined });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const checked = useMemo(() => value ?? defaultValue, [value, defaultValue]);
  const radioGroupValueValue = refObject(checked);
  const context = useMemo(
    (): RadioGroupContext | undefined => ({ name, disabled }),
    [name, disabled],
  );
  const radioGroupContextValue = refObject(context);

  function onChange(event: Event) {
    const target = event.target;
    if (
      target instanceof HTMLInputElement &&
      target.type === "radio" &&
      target.name === nameRef.current
    ) {
      valueRef.current = target.value;
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    }
  }

  const [divListeners] = useState(
    () => (element: Element | null) => listen(element, "change", (event) => onChange(event)),
  );

  const rootRef = useMemo(() => mergeRefs(divListeners, ref), [divListeners, ref]);

  return (
    <RadioGroupValueKey value={radioGroupValueValue}>
      <RadioGroupContextKey value={radioGroupContextValue}>
        <div
          role="radiogroup"
          aria-required={required ? "true" : "false"}
          aria-orientation={orientation}
          data-radio-group="true"
          data-disabled={disabled ? "true" : undefined}
          className={cx(
            "grid gap-2",
            orientation === "horizontal" ? "grid-flow-col auto-cols-max" : null,
            className,
          )}
          ref={rootRef}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </RadioGroupContextKey>
    </RadioGroupValueKey>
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
//# sourceMappingURL=RadioGroup.tsx.map
