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

export interface DropdownMenuRadioGroupProps {
  /** The item selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
}

export interface DropdownMenuRadioGroupModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
}

export const DropdownMenuRadioValueKey = createContextId<ReadonlySignal<string>>(
  "astroaccess.dropdown-menu.radio-value",
);

export default component$<
  DropdownMenuRadioGroupProps &
    DropdownMenuRadioGroupModels &
    Omit<PropsOf<"div">, "defaultValue" | "value" | "onValueChange$" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(
  ({
    defaultValue = "",
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    onClick$,
    ...attributes
  }) => {
    const valueLocal = useSignal<string>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const selected = useComputed$(() => value.value ?? defaultValue);

    useContextProvider(DropdownMenuRadioValueKey, selected);

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const item = ownTarget(
        event.target,
        element,
        "[data-menu-radio-item]",
        "[data-menu-radio-group]",
      );
      const next = item?.dataset["value"];
      if (next !== undefined && !item?.hasAttribute("data-disabled")) await setValue(next);
    });

    return (
      <div
        role="presentation"
        class={["contents", className]}
        data-menu-radio-group="true"
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        style={style}
        {...attributes}
      >
        <div role="group">
          <Slot />
        </div>
      </div>
    );
  },
);
//# sourceMappingURL=DropdownMenuRadioGroup.tsx.map
