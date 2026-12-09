import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { ArrowDown01Icon } from "../icon/icons";
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface AccordionTriggerSlots {
  children?: ReactNode;
}

export type AccordionTriggerAttributes = Omit<ComponentPropsWithRef<"button">, "children">;

export default function AccordionTrigger({
  children,
  className,
  style,
  ...attributes
}: AccordionTriggerSlots & AccordionTriggerAttributes) {
  const closed = useMemo(() => false, []);
  const isOpen = use(AccordionItemOpenKey) ?? refObject(closed);
  const item = use(AccordionItemInfoKey);

  return (
    <button
      type="button"
      id={item?.triggerId}
      aria-controls={item?.contentId}
      aria-expanded={isOpen.value ? "true" : "false"}
      data-accordion-trigger="true"
      data-value={item?.value}
      data-state={isOpen.value ? "open" : "closed"}
      className={cx(
        "flex w-full flex-1 cursor-pointer items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
      <HugeIcon
        icon={ArrowDown01Icon}
        size={16}
        className="shrink-0 transition-transform duration-200"
      />
    </button>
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
//# sourceMappingURL=AccordionTrigger.tsx.map
