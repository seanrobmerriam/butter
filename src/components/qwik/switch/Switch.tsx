import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  component$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface SwitchProps {
  /** Submits "on" or "off" under this name with a form. */
  name?: string;
  disabled?: boolean;
}

export interface SwitchModels {
  checked?: boolean;
  onCheckedChange$?: QRL<(checked: boolean) => void>;
}

export default component$<
  SwitchProps &
    SwitchModels &
    Omit<
      PropsOf<"button">,
      "name" | "disabled" | "checked" | "onCheckedChange$" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    name,
    disabled = false,
    checked: checkedProp,
    onCheckedChange$,
    class: className,
    style,
    onClick$,
    ...attributes
  }) => {
    const checkedLocal = useSignal<boolean>(false);
    const checked = useComputed$(() =>
      checkedProp === undefined ? checkedLocal.value : checkedProp,
    );

    const setChecked = $(async (next: boolean) => {
      if (checkedProp === undefined) checkedLocal.value = next;
      await onCheckedChange$?.(next);
    });

    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked.value ? "true" : "false"}
        data-state={checked.value ? "checked" : "unchecked"}
        disabled={disabled}
        data-switch="true"
        class={[
          "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
          className,
        ]}
        onClick$={[$(() => setChecked(!checked.value)), onClick$]}
        style={style}
        {...attributes}
      >
        <span
          class="pointer-events-none block size-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
          data-state={checked.value ? "checked" : "unchecked"}
        />
        <>
          {name && checked.value ? (
            <input type="hidden" name={name} value="on" data-switch-input="true" />
          ) : null}
        </>
        {name && !checked.value ? (
          <input type="hidden" name={name} value="off" data-switch-input="true" />
        ) : null}
      </button>
    );
  },
);
//# sourceMappingURL=Switch.tsx.map
