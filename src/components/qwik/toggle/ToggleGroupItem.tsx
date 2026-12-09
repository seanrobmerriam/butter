import { ToggleGroupContextKey, ToggleGroupValueKey } from "./ToggleGroup";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface ToggleGroupItemProps {
  value: string;
  /** Defaults to the group's. */
  variant?: ToggleVariant;
  /** Defaults to the group's. */
  size?: ToggleSize;
  disabled?: boolean;
}

export default component$<
  ToggleGroupItemProps &
    Omit<PropsOf<"button">, "value" | "variant" | "size" | "disabled" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ value, variant, size, disabled = false, class: className, style, ...attributes }) => {
  const none = useComputed$((): string[] => []);
  const pressedValues = useContext(ToggleGroupValueKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const group = useContext(ToggleGroupContextKey, (provided?) => provided);
  const pressed = useComputed$(() => pressedValues.value.includes(value));

  return (
    <button
      type="button"
      data-toggle-group-item="true"
      data-value={value}
      data-state={pressed.value ? "on" : "off"}
      aria-pressed={pressed.value ? "true" : "false"}
      disabled={disabled || (group?.disabled ?? false)}
      class={[
        toggleBase,
        toggleVariants[variant ?? group?.variant ?? "default"],
        toggleSizes[size ?? group?.size ?? "default"],
        "rounded-md",
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </button>
  );
});
//# sourceMappingURL=ToggleGroupItem.tsx.map
