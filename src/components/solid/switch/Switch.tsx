import {
  type ComponentProps,
  type JSX,
  Show,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

export interface SwitchProps {
  /** Submits "on" or "off" under this name with a form. */
  name?: string;
  disabled?: boolean;
}

export interface SwitchModels {
  checked?: boolean;
  onCheckedChange?: (value: boolean) => void;
}

export default function Switch(
  rawProps: SwitchProps &
    SwitchModels &
    Omit<ComponentProps<"button">, "name" | "disabled" | "checked" | "style" | "onClick"> & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"button">["onClick"], (event: never) => void>;
    },
) {
  const props = mergeProps({ disabled: false } satisfies Partial<SwitchProps>, rawProps);
  const [, others] = splitProps(props, [
    "name",
    "disabled",
    "checked",
    "onCheckedChange",
    "class",
    "onClick",
  ]);

  const [localChecked, setLocalChecked] = createSignal<boolean>(false);
  const checked = () => (props.checked === undefined ? localChecked() : props.checked);

  function setChecked(next: boolean) {
    setLocalChecked(next);
    props.onCheckedChange?.(next);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked() ? "true" : "false"}
      data-state={checked() ? "checked" : "unchecked"}
      disabled={props.disabled}
      data-switch="true"
      class={
        props.class
          ? `peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input ${props.class}`
          : "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input"
      }
      onClick={(event) => {
        setChecked(!checked());
        props.onClick?.(event);
      }}
      {...others}
    >
      <span
        class="pointer-events-none block size-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
        data-state={checked() ? "checked" : "unchecked"}
      />
      <Show when={props.name && checked() ? { name: props.name } : undefined}>
        {(narrowed) => (
          <input type="hidden" name={narrowed().name} value="on" data-switch-input="true" />
        )}
      </Show>
      <Show when={props.name && !checked() ? { name: props.name } : undefined}>
        {(narrowed) => (
          <input type="hidden" name={narrowed().name} value="off" data-switch-input="true" />
        )}
      </Show>
    </button>
  );
}
//# sourceMappingURL=Switch.tsx.map
