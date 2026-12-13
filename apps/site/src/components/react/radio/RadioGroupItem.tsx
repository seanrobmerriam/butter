import { cx } from "../_unframework/cx";
import { type RadioGroupContext, RadioGroupContextKey, RadioGroupValueKey } from "./RadioGroup";
import {
  type ComponentPropsWithRef,
  use,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
} from "react";

export interface RadioGroupItemProps {
  value: string;
  /** Group name for standalone use outside a RadioGroup (which sets it automatically). */
  name?: string;
  disabled?: boolean;
}

export type RadioGroupItemAttributes = Omit<
  ComponentPropsWithRef<"label">,
  "value" | "name" | "disabled" | "children"
>;

export default function RadioGroupItem({
  value,
  name,
  disabled = false,
  className,
  style,
  ...attributes
}: RadioGroupItemProps & RadioGroupItemAttributes) {
  const none = useMemo(() => "", []);
  const groupValue = use(RadioGroupValueKey) ?? refObject(none);
  const alone = useMemo((): RadioGroupContext | undefined => undefined, []);
  const group = use(RadioGroupContextKey) ?? refObject(alone);
  const [picked, setPicked] = useState(groupValue.value);
  const pickedRef = useRef(picked);
  const isDisabled = useMemo(() => disabled || (group.value?.disabled ?? false), [disabled, group]);

  const previousGroupValue = useRef(groupValue.value);
  const onGroupValueChange = useEffectEvent((next: typeof groupValue.value) => {
    pickedRef.current = next;
    setPicked(pickedRef.current);
  });
  useEffect(() => {
    const previous = previousGroupValue.current;
    if (Object.is(previous, groupValue.value)) return;
    previousGroupValue.current = groupValue.value;
    onGroupValueChange(groupValue.value);
  }, [groupValue.value]);

  return (
    <label
      className={cx(
        "aspect-square size-4 shrink-0 rounded-full border border-input cursor-pointer ring-offset-background transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 has-[:checked]:border-primary",
        className,
      )}
      data-radio-group-item="true"
      data-disabled={isDisabled ? "true" : undefined}
      style={style}
      {...attributes}
    >
      <input
        type="radio"
        name={group.value?.name ?? name ?? ""}
        value={value}
        disabled={isDisabled}
        className="peer sr-only"
        checked={picked === value}
        onChange={() => {
          pickedRef.current = value;
          setPicked(pickedRef.current);
        }}
      />
      <span className="flex items-center justify-center size-full rounded-full after:content-[''] after:block after:size-2 after:rounded-full after:bg-primary after:scale-0 after:transition-transform peer-checked:after:scale-100" />
    </label>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=RadioGroupItem.tsx.map
