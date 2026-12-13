import { cx } from "../_unframework/cx";
import { ownTarget } from "../lib/dom";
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

export interface DropdownMenuRadioGroupProps {
  /** The item selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
}

export interface DropdownMenuRadioGroupModels {
  value?: string;
  onValueChange?: (value: string | undefined) => void;
}

export interface DropdownMenuRadioGroupSlots {
  children?: ReactNode;
}

export type DropdownMenuRadioGroupAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "defaultValue" | "value" | "onValueChange" | "children"
>;

export const DropdownMenuRadioValueKey = createContext<{ readonly value: string } | undefined>(
  undefined,
);

export default function DropdownMenuRadioGroup({
  defaultValue = "",
  value: valueProp,
  onValueChange,
  children,
  className,
  style,
  onClick: onClick_1,
  ...attributes
}: DropdownMenuRadioGroupProps &
  DropdownMenuRadioGroupModels &
  DropdownMenuRadioGroupSlots &
  DropdownMenuRadioGroupAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string | undefined }>({ value: undefined });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const selected = useMemo(() => value ?? defaultValue, [value, defaultValue]);
  const dropdownMenuRadioValueValue = refObject(selected);

  function onClick(event: MouseEvent) {
    const item = ownTarget(
      event.target,
      event.currentTarget,
      "[data-menu-radio-item]",
      "[data-menu-radio-group]",
    );
    const next = item?.dataset["value"];
    if (next !== undefined && !item?.hasAttribute("data-disabled")) {
      valueRef.current = next;
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    }
  }

  return (
    <DropdownMenuRadioValueKey value={dropdownMenuRadioValueValue}>
      <div
        role="presentation"
        className={cx("contents", className)}
        data-menu-radio-group="true"
        onClick={(event) => {
          onClick(event);
          onClick_1?.(event);
        }}
        style={style}
        {...attributes}
      >
        <div role="group">{children}</div>
      </div>
    </DropdownMenuRadioValueKey>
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
//# sourceMappingURL=DropdownMenuRadioGroup.tsx.map
