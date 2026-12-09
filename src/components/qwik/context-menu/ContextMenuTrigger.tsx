import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  sync$,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, onContextMenu$, ...attributes }) => {
  return (
    <div
      role="presentation"
      data-context-menu-trigger="true"
      preventdefault:contextmenu
      onContextMenu$={[
        sync$((event: PointerEvent) => {
          event.preventDefault();
        }),
        onContextMenu$,
      ]}
      class={className}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=ContextMenuTrigger.tsx.map
