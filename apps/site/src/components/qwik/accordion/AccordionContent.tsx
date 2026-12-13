import { AccordionItemInfoKey, AccordionItemOpenKey } from "./AccordionItem";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const closed = useComputed$(() => false);
  const isOpen = useContext(AccordionItemOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const item = useContext(AccordionItemInfoKey, (provided?) => provided);

  return (
    <div
      id={item?.contentId}
      role="region"
      aria-labelledby={item?.triggerId}
      data-accordion-content="true"
      data-state={isOpen.value ? "open" : "closed"}
      inert={!isOpen.value}
      class={[
        "grid text-sm transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
        isOpen.value ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        className,
      ]}
      style={style}
      {...attributes}
    >
      <div class="overflow-hidden">
        <div class="pb-4 pt-0">
          <Slot />
        </div>
      </div>
    </div>
  );
});
//# sourceMappingURL=AccordionContent.tsx.map
