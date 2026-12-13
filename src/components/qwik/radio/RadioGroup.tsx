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

export interface RadioGroupContext {
  name: string;
  disabled: boolean;
}

export interface RadioGroupProps {
  name: string;
  /** The option checked at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  orientation?: "horizontal" | "vertical";
}

export interface RadioGroupModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
}

export const RadioGroupValueKey = createContextId<ReadonlySignal<string>>(
  "astroaccess.radio-group.value",
);
export const RadioGroupContextKey = createContextId<ReadonlySignal<RadioGroupContext | undefined>>(
  "astroaccess.radio-group.context",
);

export default component$<
  RadioGroupProps &
    RadioGroupModels &
    Omit<
      PropsOf<"div">,
      | "name"
      | "defaultValue"
      | "disabled"
      | "required"
      | "orientation"
      | "value"
      | "onValueChange$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    name,
    defaultValue = "",
    disabled = false,
    required = false,
    orientation = "vertical",
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    onChange$,
    ...attributes
  }) => {
    const valueLocal = useSignal<string>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const checked = useComputed$(() => value.value ?? defaultValue);

    useContextProvider(RadioGroupValueKey, checked);

    const context = useComputed$((): RadioGroupContext | undefined => ({ name, disabled }));

    useContextProvider(RadioGroupContextKey, context);

    const onChange = $(async (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLInputElement && target.type === "radio" && target.name === name)
        await setValue(target.value);
    });

    return (
      <div
        role="radiogroup"
        aria-required={required ? "true" : "false"}
        aria-orientation={orientation}
        data-radio-group="true"
        data-disabled={disabled ? "true" : undefined}
        class={[
          "grid gap-2",
          orientation === "horizontal" ? "grid-flow-col auto-cols-max" : null,
          className,
        ]}
        onChange$={[$((event: Event) => onChange(event)), onChange$]}
        style={style}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=RadioGroup.tsx.map
