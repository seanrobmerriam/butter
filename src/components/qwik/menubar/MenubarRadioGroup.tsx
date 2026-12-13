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

export interface MenubarRadioGroupProps {
  /** The item selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
}

export interface MenubarRadioGroupModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
}

export const MenubarRadioValueKey = createContextId<ReadonlySignal<string>>(
  "astroaccess.menubar.radio-value",
);

export default component$<
  MenubarRadioGroupProps &
    MenubarRadioGroupModels &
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

    useContextProvider(MenubarRadioValueKey, selected);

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
//# sourceMappingURL=MenubarRadioGroup.tsx.map
