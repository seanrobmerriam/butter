import { type RadioGroupContext, RadioGroupContextKey, RadioGroupValueKey } from "./RadioGroup";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useComputed$,
  useContext,
  useSignal,
  useTask$,
} from "@qwik.dev/core";

export interface RadioGroupItemProps {
  value: string;
  /** Group name for standalone use outside a RadioGroup (which sets it automatically). */
  name?: string;
  disabled?: boolean;
}

export default component$<
  RadioGroupItemProps &
    Omit<PropsOf<"label">, "value" | "name" | "disabled" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ value, name, disabled = false, class: className, style, ...attributes }) => {
  const none = useComputed$(() => "");
  const groupValue = useContext(RadioGroupValueKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const alone = useComputed$((): RadioGroupContext | undefined => undefined);
  const group = useContext(RadioGroupContextKey, (provided?) =>
    provided === undefined ? alone : provided,
  );
  const picked = useSignal(groupValue.value);
  const isDisabled = useComputed$(() => disabled || (group.value?.disabled ?? false));

  const nextSource = useComputed$(() => groupValue.value);
  const previousNext = useSignal(() => nextSource.value);
  useTask$(
    ({ track }) => {
      const next = track(nextSource);
      if (Object.is(next, previousNext.value)) return;
      previousNext.value = next;
      picked.value = next;
    },
    { deferUpdates: false },
  );

  const currentPicked = picked.value;

  return (
    <label
      class={[
        "aspect-square size-4 shrink-0 rounded-full border border-input cursor-pointer ring-offset-background transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 has-[:checked]:border-primary",
        className,
      ]}
      data-radio-group-item="true"
      data-disabled={isDisabled.value ? "true" : undefined}
      style={style}
      {...attributes}
    >
      <input
        type="radio"
        name={group.value?.name ?? name ?? ""}
        value={value}
        disabled={isDisabled.value}
        class="peer sr-only"
        checked={currentPicked === value}
        onChange$={() => (picked.value = value)}
      />
      <span class="flex items-center justify-center size-full rounded-full after:content-[''] after:block after:size-2 after:rounded-full after:bg-primary after:scale-0 after:transition-transform peer-checked:after:scale-100" />
    </label>
  );
});
//# sourceMappingURL=RadioGroupItem.tsx.map
