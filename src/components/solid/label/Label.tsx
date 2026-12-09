import { type ComponentProps, type JSX, Show, mergeProps, splitProps } from "solid-js";

export interface LabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

export interface LabelSlots {
  children?: JSX.Element;
}

export default function Label(
  rawProps: LabelProps &
    LabelSlots &
    Omit<ComponentProps<"label">, "required" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps({ required: false } satisfies Partial<LabelProps>, rawProps);
  const [, others] = splitProps(props, ["required", "children", "class"]);

  return (
    <label
      class={
        props.class
          ? `text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${props.class}`
          : "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      }
      {...others}
    >
      {props.children}
      <Show when={props.required}>
        <span class="text-destructive ml-1">*</span>
      </Show>
    </label>
  );
}
//# sourceMappingURL=Label.tsx.map
