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

export interface MenubarRadioGroupProps {
  /** The item selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
}

export interface MenubarRadioGroupModels {
  value?: string;
  onValueChange?: (value: string | undefined) => void;
}

export interface MenubarRadioGroupSlots {
  children?: ReactNode;
}

export type MenubarRadioGroupAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "defaultValue" | "value" | "onValueChange" | "children"
>;

export const MenubarRadioValueKey = createContext<{ readonly value: string } | undefined>(
  undefined,
);

export default function MenubarRadioGroup({
  defaultValue = "",
  value: valueProp,
  onValueChange,
  children,
  className,
  style,
  onClick: onClick_1,
  ...attributes
}: MenubarRadioGroupProps &
  MenubarRadioGroupModels &
  MenubarRadioGroupSlots &
  MenubarRadioGroupAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string | undefined }>({ value: undefined });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const selected = useMemo(() => value ?? defaultValue, [value, defaultValue]);
  const menubarRadioValueValue = refObject(selected);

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
    <MenubarRadioValueKey value={menubarRadioValueValue}>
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
    </MenubarRadioValueKey>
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
//# sourceMappingURL=MenubarRadioGroup.tsx.map
