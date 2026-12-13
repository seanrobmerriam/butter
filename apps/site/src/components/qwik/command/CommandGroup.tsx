import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface CommandGroupProps {
  heading?: string;
}

export default component$<
  CommandGroupProps &
    Omit<PropsOf<"div">, "heading" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ heading, class: className, style, ...attributes }) => {
  return (
    <div
      class={[
        "overflow-hidden p-1 text-foreground [&:not(:has([data-command-item]:not(.hidden)))]:hidden",
        className,
      ]}
      data-command-group="true"
      role="group"
      aria-label={heading}
      style={style}
      {...attributes}
    >
      <>
        {heading ? (
          <div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">{heading}</div>
        ) : null}
      </>
      <Slot />
    </div>
  );
});
//# sourceMappingURL=CommandGroup.tsx.map
