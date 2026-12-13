import { AccordionOpenKey } from "./Accordion";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type ReadonlySignal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContext,
  useContextProvider,
  useId,
} from "@qwik.dev/core";

export interface AccordionItemProps {
  value: string;
}

export interface AccordionItemInfo {
  value: string;
  triggerId: string;
  contentId: string;
}

export const AccordionItemOpenKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.accordion-item.open",
);
export const AccordionItemInfoKey = createContextId<AccordionItemInfo>(
  "astroaccess.accordion-item.info",
);

export default component$<
  AccordionItemProps &
    Omit<PropsOf<"div">, "value" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ value, class: className, style, ...attributes }) => {
  const none = useComputed$((): string[] => []);
  const open = useContext(AccordionOpenKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const id = "uf-id-" + useId();
  const isOpen = useComputed$(() => open.value.includes(value));

  useContextProvider(AccordionItemOpenKey, isOpen);

  useContextProvider(AccordionItemInfoKey, {
    value,
    triggerId: `${id}-trigger`,
    contentId: `${id}-content`,
  });

  return (
    <div
      class={["border-b", className]}
      data-accordion-item="true"
      data-value={value}
      data-state={isOpen.value ? "open" : "closed"}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=AccordionItem.tsx.map
