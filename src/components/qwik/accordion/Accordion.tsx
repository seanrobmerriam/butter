import { ownTarget } from "../lib/dom";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type ReadonlySignal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContextProvider,
  useSignal,
} from "@qwik.dev/core";

export type AccordionType = "single" | "multiple";

export interface AccordionProps {
  /** `single` keeps at most one item open; `multiple` lets any number be open. */
  type?: AccordionType;
  /** The items open at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

export interface AccordionModels {
  value?: string[];
  onValueChange$?: QRL<(value: string[]) => void>;
}

export const AccordionOpenKey = createContextId<ReadonlySignal<string[]>>(
  "astroaccess.accordion.open",
);

export default component$<
  AccordionProps &
    AccordionModels &
    Omit<
      PropsOf<"div">,
      "type" | "defaultValue" | "value" | "onValueChange$" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    type = "single",
    defaultValue = [],
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    onClick$,
    ...attributes
  }) => {
    const valueLocal = useSignal<string[]>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string[]) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const open = useComputed$(() => value.value ?? defaultValue);

    useContextProvider(AccordionOpenKey, open);

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const trigger = ownTarget(
        event.target,
        element,
        "[data-accordion-trigger]",
        "[data-accordion]",
      );
      const item = trigger?.dataset["value"];
      if (item === undefined) return;
      const current = open.value;
      if (current.includes(item)) await setValue(current.filter((v) => v !== item));
      else await setValue(type === "single" ? [item] : [...current, item]);
    });

    return (
      <div
        role="presentation"
        class={["w-full", className]}
        data-accordion="true"
        data-type={type}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        style={style}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=Accordion.tsx.map
