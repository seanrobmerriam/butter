import { type ToggleGroupContext, ToggleGroupContextKey, ToggleGroupValueKey } from "./ToggleGroup";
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
  const alone = useComputed$((): ToggleGroupContext | undefined => undefined);
  const group = useContext(ToggleGroupContextKey, (provided?) =>
    provided === undefined ? alone : provided,
  );
  const pressed = useComputed$(() => pressedValues.value.includes(value));

  return (
    <button
      type="button"
      data-toggle-group-item="true"
      data-value={value}
      data-state={pressed.value ? "on" : "off"}
      aria-pressed={pressed.value ? "true" : "false"}
      disabled={disabled || (group.value?.disabled ?? false)}
      class={[
        toggleBase,
        toggleVariants[variant ?? group.value?.variant ?? "default"],
        toggleSizes[size ?? group.value?.size ?? "default"],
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
