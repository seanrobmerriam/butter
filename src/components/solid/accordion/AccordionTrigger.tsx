import HugeIcon from "../icon/HugeIcon";
import { ArrowDown01Icon } from "../icon/icons";
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface AccordionTriggerSlots {
  children?: JSX.Element;
}

export default function AccordionTrigger(
  props: AccordionTriggerSlots &
    Omit<ComponentProps<"button">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const closed = createMemo(() => false);
  const isOpen = useContext(AccordionItemOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const item = useContext(AccordionItemInfoKey);

  return (
    <button
      type="button"
      id={item?.triggerId}
      aria-controls={item?.contentId}
      aria-expanded={isOpen.value ? "true" : "false"}
      data-accordion-trigger="true"
      data-value={item?.value}
      data-state={isOpen.value ? "open" : "closed"}
      class={
        props.class
          ? `flex w-full flex-1 cursor-pointer items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180 ${props.class}`
          : "flex w-full flex-1 cursor-pointer items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180"
      }
      {...others}
    >
      {props.children}
      <HugeIcon
        icon={ArrowDown01Icon}
        size={16}
        class="shrink-0 transition-transform duration-200"
      />
    </button>
  );
}
//# sourceMappingURL=AccordionTrigger.tsx.map
