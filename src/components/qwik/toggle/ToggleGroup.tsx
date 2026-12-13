import { ownTarget } from "../lib/dom";
import type { ToggleSize, ToggleVariant } from "./styles";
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

export interface ToggleGroupContext {
  variant: ToggleVariant;
  size: ToggleSize;
  disabled: boolean;
}

export interface ToggleGroupProps {
  /** `single` presses at most one item; `multiple` any number. */
  type?: "single" | "multiple";
  variant?: ToggleVariant;
  size?: ToggleSize;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  /** The items pressed at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

export interface ToggleGroupModels {
  value?: string[];
  onValueChange$?: QRL<(value: string[]) => void>;
}

const joined = {
  horizontal:
    "flex-row items-center [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-r-none [&>*:last-child:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:-ml-px",
  vertical:
    "flex-col items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-b-none [&>*:last-child:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:-mt-px",
};
const scope = "[data-toggle-group]";

export const ToggleGroupValueKey = createContextId<ReadonlySignal<string[]>>(
  "astroaccess.toggle-group.value",
);
export const ToggleGroupContextKey = createContextId<
  ReadonlySignal<ToggleGroupContext | undefined>
>("astroaccess.toggle-group.context");

export default component$<
  ToggleGroupProps &
    ToggleGroupModels &
    Omit<
      PropsOf<"div">,
      | "type"
      | "variant"
      | "size"
      | "orientation"
      | "disabled"
      | "defaultValue"
      | "value"
      | "onValueChange$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    type = "single",
    variant = "default",
    size = "default",
    orientation = "horizontal",
    disabled = false,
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

    const pressed = useComputed$(() => value.value ?? defaultValue);

    useContextProvider(ToggleGroupValueKey, pressed);

    const context = useComputed$((): ToggleGroupContext | undefined => ({
      variant,
      size,
      disabled,
    }));

    useContextProvider(ToggleGroupContextKey, context);

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const item = ownTarget(event.target, element, "[data-toggle-group-item]", scope);
      const itemValue = item?.dataset["value"];
      if (itemValue === undefined || item?.hasAttribute("disabled")) return;
      const current = pressed.value;
      if (current.includes(itemValue)) await setValue(current.filter((v) => v !== itemValue));
      else await setValue(type === "single" ? [itemValue] : [...current, itemValue]);
    });

    return (
      <div
        role="presentation"
        class={["contents", className]}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        style={style}
        {...attributes}
      >
        <div
          role="group"
          data-toggle-group="true"
          data-type={type}
          data-orientation={orientation}
          data-disabled={disabled ? "true" : undefined}
          class={["inline-flex", joined[orientation]]}
        >
          <Slot />
        </div>
      </div>
    );
  },
);
//# sourceMappingURL=ToggleGroup.tsx.map
