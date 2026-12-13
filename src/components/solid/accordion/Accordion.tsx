import { ownTarget } from "../lib/dom";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

export type AccordionType = "single" | "multiple";

export interface AccordionProps {
  /** `single` keeps at most one item open; `multiple` lets any number be open. */
  type?: AccordionType;
  /** The items open at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

export interface AccordionModels {
  value?: string[];
  onValueChange?: (value: string[]) => void;
}

export interface AccordionSlots {
  children?: JSX.Element;
}

export const AccordionOpenKey = createContext<{ readonly value: string[] }>();

export default function Accordion(
  rawProps: AccordionProps &
    AccordionModels &
    AccordionSlots &
    Omit<
      ComponentProps<"div">,
      "type" | "defaultValue" | "children" | "value" | "style" | "onClick"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
    },
) {
  const defaults: Required<Pick<AccordionProps, "type" | "defaultValue">> = {
    type: "single",
    defaultValue: [],
  };
  const props = mergeProps(defaults, rawProps);
  const [, others] = splitProps(props, [
    "type",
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

  const open = createMemo(() => value() ?? props.defaultValue);

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(
      event.target,
      event.currentTarget,
      "[data-accordion-trigger]",
      "[data-accordion]",
    );
    const item = trigger?.dataset["value"];
    if (item === undefined) return;
    const current = open();
    if (current.includes(item)) setValue(current.filter((v) => v !== item));
    else setValue(props.type === "single" ? [item] : [...current, item]);
  }

  return (
    <AccordionOpenKey.Provider
      value={{
        get value() {
          return open();
        },
      }}
    >
      <div
        role="presentation"
        class={props.class ? `w-full ${props.class}` : "w-full"}
        data-accordion="true"
        data-type={props.type}
        onClick={(event) => {
          onClick(event);
          props.onClick?.(event);
        }}
        {...others}
      >
        {props.children}
      </div>
    </AccordionOpenKey.Provider>
  );
}
//# sourceMappingURL=Accordion.tsx.map
