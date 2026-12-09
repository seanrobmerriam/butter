import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type ReadonlySignal,
  type Signal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useConstant,
  useContextProvider,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

export interface ContextMenuPosition {
  x: number;
  y: number;
}

const scope = "[data-context-menu]";

export const ContextMenuOpenKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.context-menu.open",
);
export const ContextMenuPositionKey = createContextId<ReadonlySignal<ContextMenuPosition>>(
  "astroaccess.context-menu.position",
);

export default component$<
  Omit<PropsOf<"div">, "class" | "style" | "ref"> & {
    class?: ClassList;
    style?: CSSProperties;
    ref?: Signal<Element | undefined>;
  }
>(({ class: className, style, onContextMenu$, onClick$, onKeyDown$, ref, ...attributes }) => {
  const root = useSignal<HTMLDivElement>();
  const open = useSignal(false);
  const position = useSignal<ContextMenuPosition>({ x: 0, y: 0 });
  const isOpen = useComputed$(() => open.value);
  const at = useComputed$(() => position.value);

  useContextProvider(ContextMenuOpenKey, isOpen);

  useContextProvider(ContextMenuPositionKey, at);

  const previousOpen = useSignal(() => open.value);
  useVisibleTask$(
    ({ track }) => {
      const value = track(open);
      if (Object.is(value, previousOpen.value)) return;
      previousOpen.value = value;
      if (value) focusFirstItem(ownPart(root.value ?? null, "[data-menu-content]", scope));
    },
    { strategy: "document-ready" },
  );

  const onDocumentClick = useConstant(() =>
    $((event: MouseEvent) => {
      const target = event.target;
      if (
        open.value &&
        target instanceof Node &&
        !ownPart(root.value ?? null, "[data-menu-content]", scope)?.contains(target)
      ) {
        open.value = false;
      }
    }),
  );

  useVisibleTask$(
    () => {
      document.addEventListener("click", onDocumentClick);
    },
    { strategy: "document-ready" },
  );

  const onContextmenu = $((event: MouseEvent, element: Element) => {
    if (!ownTarget(event.target, element, "[data-context-menu-trigger]", scope)) return;
    position.value = { x: event.clientX, y: event.clientY };
    open.value = true;
  });

  const onClick = $((event: MouseEvent) => {
    if (closesMenu(event.target, root.value ?? null)) open.value = false;
  });

  const onKeydown = $((event: KeyboardEvent) => {
    if (!open.value) return;
    if (
      (event.key === "Escape" && !inSubmenu(event.target, root.value ?? null)) ||
      event.key === "Tab"
    )
      open.value = false;
  });

  useVisibleTask$(
    ({ cleanup }) => {
      cleanup(() => {
        document.removeEventListener("click", onDocumentClick);
      });
    },
    { strategy: "document-ready" },
  );

  return (
    <div
      ref={(element) => {
        root.value = element;
        if (ref) ref.value = element;
      }}
      role="presentation"
      class={["relative", className]}
      data-context-menu="true"
      data-state={isOpen.value ? "open" : "closed"}
      onContextMenu$={[
        $((event: PointerEvent, element: Element) => onContextmenu(event, element)),
        onContextMenu$,
      ]}
      onClick$={[$((event: PointerEvent) => onClick(event)), onClick$]}
      onKeyDown$={[$((event: KeyboardEvent) => onKeydown(event)), onKeyDown$]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=ContextMenu.tsx.map
