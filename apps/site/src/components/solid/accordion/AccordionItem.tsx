import { AccordionOpenKey } from "./Accordion";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createUniqueId,
  splitProps,
  untrack,
  useContext,
} from "solid-js";

export interface AccordionItemProps {
  value: string;
}

export interface AccordionItemInfo {
  value: string;
  triggerId: string;
  contentId: string;
}

export interface AccordionItemSlots {
  children?: JSX.Element;
}

export const AccordionItemOpenKey = createContext<{ readonly value: boolean }>();

export const AccordionItemInfoKey = createContext<AccordionItemInfo>();

export default function AccordionItem(
  props: AccordionItemProps &
    AccordionItemSlots &
    Omit<ComponentProps<"div">, "value" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["value", "children", "class"]);

  const none = createMemo((): string[] => []);
  const open = useContext(AccordionOpenKey) ?? {
    get value() {
      return none();
    },
  };
  const id = `uf-id-${createUniqueId()}`;
  const isOpen = createMemo(() => open.value.includes(props.value));

  return (
    <AccordionItemOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <AccordionItemInfoKey.Provider
        value={untrack(() => ({
          value: props.value,
          triggerId: `${id}-trigger`,
          contentId: `${id}-content`,
        }))}
      >
        <div
          class={props.class ? `border-b ${props.class}` : "border-b"}
          data-accordion-item="true"
          data-value={props.value}
          data-state={isOpen() ? "open" : "closed"}
          {...others}
        >
          {props.children}
        </div>
      </AccordionItemInfoKey.Provider>
    </AccordionItemOpenKey.Provider>
  );
}
//# sourceMappingURL=AccordionItem.tsx.map
