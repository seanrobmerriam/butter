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

export type AccordionType = "single" | "multiple";

export interface AccordionProps {
  /** `single` keeps at most one item open; `multiple` lets any number be open. */
  type?: AccordionType;
  /** The items open at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

export interface AccordionModels {
  value?: string[];
  onValueChange?: (value: string[] | undefined) => void;
}

export interface AccordionSlots {
  children?: ReactNode;
}

export type AccordionAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "type" | "defaultValue" | "value" | "onValueChange" | "children"
>;

export const AccordionOpenKey = createContext<{ readonly value: string[] } | undefined>(undefined);

export default function Accordion({
  type = "single",
  defaultValue = [],
  value: valueProp,
  onValueChange,
  children,
  className,
  style,
  onClick: onClick_1,
  ...attributes
}: AccordionProps & AccordionModels & AccordionSlots & AccordionAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string[] | undefined }>({
    value: undefined,
  });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const open = useMemo(() => value ?? defaultValue, [value, defaultValue]);

  function currentOpen() {
    return valueRef.current ?? defaultValue;
  }

  const accordionOpenValue = refObject(open);

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(
      event.target,
      event.currentTarget,
      "[data-accordion-trigger]",
      "[data-accordion]",
    );
    const item = trigger?.dataset["value"];
    if (item === undefined) return;
    const current = currentOpen();
    if (current.includes(item)) {
      valueRef.current = current.filter((v) => v !== item);
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    } else {
      valueRef.current = type === "single" ? [item] : [...current, item];
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    }
  }

  return (
    <AccordionOpenKey value={accordionOpenValue}>
      <div
        role="presentation"
        className={cx("w-full", className)}
        data-accordion="true"
        data-type={type}
        onClick={(event) => {
          onClick(event);
          onClick_1?.(event);
        }}
        style={style}
        {...attributes}
      >
        {children}
      </div>
    </AccordionOpenKey>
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
//# sourceMappingURL=Accordion.tsx.map
