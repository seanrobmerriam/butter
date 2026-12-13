import { type ComponentProps, type JSX, Show, splitProps } from "solid-js";

export interface CommandGroupProps {
  heading?: string;
}

export interface CommandGroupSlots {
  children?: JSX.Element;
}

export default function CommandGroup(
  props: CommandGroupProps &
    CommandGroupSlots &
    Omit<ComponentProps<"div">, "heading" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["heading", "children", "class"]);

  return (
    <div
      class={
        props.class
          ? `overflow-hidden p-1 text-foreground [&:not(:has([data-command-item]:not(.hidden)))]:hidden ${props.class}`
          : "overflow-hidden p-1 text-foreground [&:not(:has([data-command-item]:not(.hidden)))]:hidden"
      }
      data-command-group="true"
      role="group"
      aria-label={props.heading}
      {...others}
    >
      <Show when={props.heading}>
        {(heading) => (
          <div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">{heading()}</div>
        )}
      </Show>
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CommandGroup.tsx.map
