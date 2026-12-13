import HugeIcon from "../icon/HugeIcon";
import { ArrowDown01Icon } from "../icon/icons";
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
  Omit<PropsOf<"button">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const closed = useComputed$(() => false);
  const isOpen = useContext(AccordionItemOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const item = useContext(AccordionItemInfoKey, (provided?) => provided);

  return (
    <button
      type="button"
      id={item?.triggerId}
      aria-controls={item?.contentId}
      aria-expanded={isOpen.value ? "true" : "false"}
      data-accordion-trigger="true"
      data-value={item?.value}
      data-state={isOpen.value ? "open" : "closed"}
      class={[
        "flex w-full flex-1 cursor-pointer items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
      <HugeIcon
        icon={ArrowDown01Icon}
        size={16}
        class={["shrink-0 transition-transform duration-200"]}
      />
    </button>
  );
});
//# sourceMappingURL=AccordionTrigger.tsx.map
