import { cx } from "../_unframework/cx";
import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Tick02Icon } from "../icon/icons";
import { type ComponentProps, type JSX, createSignal, mergeProps, splitProps } from "solid-js";

export interface CheckboxProps {
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Submitted with the form when checked (default "on", as the browser does). */
  value?: string;
}

export interface CheckboxModels {
  checked?: boolean;
  onCheckedChange?: (value: boolean) => void;
}

const inputClasses = [
  "peer size-4 shrink-0 appearance-none rounded-sm border border-border bg-background",
  "cursor-pointer transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "checked:bg-primary checked:border-primary",
  "aria-invalid:border-destructive",
].join(" ");

export default function Checkbox(
  rawProps: CheckboxProps &
    CheckboxModels &
    Omit<
      ComponentProps<"input">,
      "disabled" | "required" | "name" | "value" | "checked" | "style" | "onChange" | "ref"
    > & {
      style?: JSX.CSSProperties;
      onChange?: Extract<ComponentProps<"input">["onChange"], (event: never) => void>;
    } & Pick<ComponentProps<"span">, "ref">,
) {
  const props = mergeProps(
    { disabled: false, required: false, value: "on" } satisfies Partial<CheckboxProps>,
    rawProps,
  );
  const [, rest] = splitProps(props, [
    "disabled",
    "required",
    "name",
    "value",
    "checked",
    "onCheckedChange",
    "ref",
    "class",
    "onChange",
  ]);

  const [localChecked, setLocalChecked] = createSignal<boolean>(false);
  const checked = () => (props.checked === undefined ? localChecked() : props.checked);

  function setChecked(next: boolean) {
    setLocalChecked(next);
    props.onCheckedChange?.(next);
  }

  return (
    <span
      class="relative inline-flex items-center justify-center"
      {...scopeAttributes(props)}
      ref={props.ref}
    >
      <input
        type="checkbox"
        name={props.name}
        value={props.value}
        disabled={props.disabled}
        required={props.required}
        class={cx(inputClasses, props.class)}
        checked={checked()}
        onChange={(event) => {
          setChecked(event.currentTarget.checked);
          props.onChange?.(event);
        }}
        {...restAttributes(rest)}
      />
      <HugeIcon
        icon={Tick02Icon}
        class="pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity"
      />
    </span>
  );
}

/** What the consumer passes, but the scope attributes of the styled parents, which the root keeps. */
function restAttributes(rest: object): Record<string, unknown> {
  const attributes: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(rest)) {
    if (!name.startsWith("data-uf-")) attributes[name] = value;
  }
  return attributes;
}
//# sourceMappingURL=Checkbox.tsx.map
