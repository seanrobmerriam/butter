import { cx } from "../_unframework/cx";
import { AccordionOpenKey } from "./Accordion";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  createContext,
  use,
  useId,
  useMemo,
  useState,
} from "react";

export interface AccordionItemProps {
  value: string;
}

export interface AccordionItemInfo {
  value: string;
  triggerId: string;
  contentId: string;
}

export interface AccordionItemSlots {
  children?: ReactNode;
}

export type AccordionItemAttributes = Omit<ComponentPropsWithRef<"div">, "value" | "children">;

export const AccordionItemOpenKey = createContext<{ readonly value: boolean } | undefined>(
  undefined,
);

export const AccordionItemInfoKey = createContext<AccordionItemInfo | undefined>(undefined);

export default function AccordionItem({
  value,
  children,
  className,
  style,
  ...attributes
}: AccordionItemProps & AccordionItemSlots & AccordionItemAttributes) {
  const none = useMemo((): string[] => [], []);
  const open = use(AccordionOpenKey) ?? refObject(none);
  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open.value.includes(value), [open, value]);
  const accordionItemOpenValue = refObject(isOpen);
  const [accordionItemInfoValue] = useState({
    value,
    triggerId: `${id}-trigger`,
    contentId: `${id}-content`,
  });

  return (
    <AccordionItemOpenKey value={accordionItemOpenValue}>
      <AccordionItemInfoKey value={accordionItemInfoValue}>
        <div
          className={cx("border-b", className)}
          data-accordion-item="true"
          data-value={value}
          data-state={isOpen ? "open" : "closed"}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </AccordionItemInfoKey>
    </AccordionItemOpenKey>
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
//# sourceMappingURL=AccordionItem.tsx.map
