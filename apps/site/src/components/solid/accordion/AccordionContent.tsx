import { cx } from "../_unframework/cx";
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface AccordionContentSlots {
  children?: JSX.Element;
}

export default function AccordionContent(
  props: AccordionContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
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
    <div
      id={item?.contentId}
      role="region"
      aria-labelledby={item?.triggerId}
      data-accordion-content="true"
      data-state={isOpen.value ? "open" : "closed"}
      inert={!isOpen.value}
      class={cx(
        "grid text-sm transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
        isOpen.value ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        props.class,
      )}
      {...others}
    >
      <div class="overflow-hidden">
        <div class="pb-4 pt-0">{props.children}</div>
      </div>
    </div>
  );
}
//# sourceMappingURL=AccordionContent.tsx.map
