import { cx } from "../_unframework/cx";
import { ownTarget } from "../lib/dom";
import type { ToggleSize, ToggleVariant } from "./styles";
import {
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
  createContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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
  onValueChange?: (value: string[] | undefined) => void;
}

export interface ToggleGroupSlots {
  children?: ReactNode;
}

export type ToggleGroupAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "type"
  | "variant"
  | "size"
  | "orientation"
  | "disabled"
  | "defaultValue"
  | "value"
  | "onValueChange"
  | "children"
>;

const joined = {
  horizontal:
    "flex-row items-center [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-r-none [&>*:last-child:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:-ml-px",
  vertical:
    "flex-col items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-b-none [&>*:last-child:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:-mt-px",
};
const scope = "[data-toggle-group]";

export const ToggleGroupValueKey = createContext<{ readonly value: string[] } | undefined>(
  undefined,
);

export const ToggleGroupContextKey = createContext<
  { readonly value: ToggleGroupContext | undefined } | undefined
>(undefined);

export default function ToggleGroup({
  type = "single",
  variant = "default",
  size = "default",
  orientation = "horizontal",
  disabled = false,
  defaultValue = [],
  value: valueProp,
  onValueChange,
  children,
  className,
  style,
  onClick: onClick_1,
  ...attributes
}: ToggleGroupProps & ToggleGroupModels & ToggleGroupSlots & ToggleGroupAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string[] | undefined }>({
    value: undefined,
  });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const pressed = useMemo(() => value ?? defaultValue, [value, defaultValue]);

  function currentPressed() {
    return valueRef.current ?? defaultValue;
  }

  const toggleGroupValueValue = refObject(pressed);
  const context = useMemo(
    (): ToggleGroupContext | undefined => ({ variant, size, disabled }),
    [variant, size, disabled],
  );
  const toggleGroupContextValue = refObject(context);

  function onClick(event: MouseEvent) {
    const item = ownTarget(event.target, event.currentTarget, "[data-toggle-group-item]", scope);
    const itemValue = item?.dataset["value"];
    if (itemValue === undefined || item?.hasAttribute("disabled")) return;
    const current = currentPressed();
    if (current.includes(itemValue)) {
      valueRef.current = current.filter((v) => v !== itemValue);
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    } else {
      valueRef.current = type === "single" ? [itemValue] : [...current, itemValue];
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    }
  }

  return (
    <ToggleGroupValueKey value={toggleGroupValueValue}>
      <ToggleGroupContextKey value={toggleGroupContextValue}>
        <div
          role="presentation"
          className={cx("contents", className)}
          onClick={(event) => {
            onClick(event);
            onClick_1?.(event);
          }}
          style={style}
          {...attributes}
        >
          <div
            role="group"
            data-toggle-group="true"
            data-type={type}
            data-orientation={orientation}
            data-disabled={disabled ? "true" : undefined}
            className={cx("inline-flex", joined[orientation])}
          >
            {children}
          </div>
        </div>
      </ToggleGroupContextKey>
    </ToggleGroupValueKey>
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
//# sourceMappingURL=ToggleGroup.tsx.map
