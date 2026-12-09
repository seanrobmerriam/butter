import { cx } from "../_unframework/cx";
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface AccordionContentSlots {
  children?: ReactNode;
}

export type AccordionContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function AccordionContent({
  children,
  className,
  style,
  ...attributes
}: AccordionContentSlots & AccordionContentAttributes) {
  const closed = useMemo(() => false, []);
  const isOpen = use(AccordionItemOpenKey) ?? refObject(closed);
  const item = use(AccordionItemInfoKey);

  return (
    <div
      id={item?.contentId}
      role="region"
      aria-labelledby={item?.triggerId}
      data-accordion-content="true"
      data-state={isOpen.value ? "open" : "closed"}
      inert={!isOpen.value}
      className={cx(
        "grid text-sm transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
        isOpen.value ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        className,
      )}
      style={style}
      {...attributes}
    >
      <div className="overflow-hidden">
        <div className="pb-4 pt-0">{children}</div>
      </div>
    </div>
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
//# sourceMappingURL=AccordionContent.tsx.map
