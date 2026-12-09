import { FieldIdsKey } from "./Field";
import { type ComponentProps, type JSX, Show, mergeProps, splitProps, useContext } from "solid-js";

export interface FieldLabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

export interface FieldLabelSlots {
  children?: JSX.Element;
}

export default function FieldLabel(
  rawProps: FieldLabelProps &
    FieldLabelSlots &
    Omit<ComponentProps<"label">, "required" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps({ required: false } satisfies Partial<FieldLabelProps>, rawProps);
  const [, others] = splitProps(props, ["required", "children", "class"]);

  const ids = useContext(FieldIdsKey);

  return (
    <label
      for={ids?.control}
      class={
        props.class
          ? `text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${props.class}`
          : "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      }
      data-field-label="true"
      {...others}
    >
      {props.children}
      <Show when={props.required}>
        <span class="text-destructive ml-1">*</span>
      </Show>
    </label>
  );
}
//# sourceMappingURL=FieldLabel.tsx.map
