import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type ReadonlySignal,
  type Signal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useConstant,
  useContextProvider,
  useId,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

export interface DropdownMenuProps {
  /** When true, selecting an item does not close the menu (e.g. color pickers). */
  keepOpen?: boolean;
}

export interface DropdownMenuModels {
  open?: boolean;
  onOpenChange$?: QRL<(open: boolean) => void>;
}

const scope = "[data-dropdown]";

export const DropdownMenuOpenKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.dropdown-menu.open",
);
export const DropdownMenuContentIdKey = createContextId<string>(
  "astroaccess.dropdown-menu.content-id",
);

export default component$<
  DropdownMenuProps &
    DropdownMenuModels &
    Omit<PropsOf<"div">, "keepOpen" | "open" | "onOpenChange$" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(
  ({
    keepOpen = false,
    open: openProp,
    onOpenChange$,
    class: className,
    style,
    onClick$,
    onKeyDown$,
    ref,
    ...attributes
  }) => {
    const openLocal = useSignal<boolean>(false);
    const open = useComputed$(() => (openProp === undefined ? openLocal.value : openProp));

    const setOpen = $(async (next: boolean) => {
      if (openProp === undefined) openLocal.value = next;
      await onOpenChange$?.(next);
    });

    const root = useSignal<HTMLDivElement>();
    const id = "uf-id-" + useId();
    const isOpen = useComputed$(() => open.value);

    useContextProvider(DropdownMenuOpenKey, isOpen);

    useContextProvider(DropdownMenuContentIdKey, `${id}-content`);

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
      $(async (event: MouseEvent) => {
        const target = event.target;
        if (open.value && target instanceof Node && !root.value?.contains(target))
          await setOpen(false);
      }),
    );

    useVisibleTask$(
      () => {
        document.addEventListener("click", onDocumentClick);
      },
      { strategy: "document-ready" },
    );

    const onClick = $(async (event: MouseEvent, element: Element) => {
      if (ownTarget(event.target, element, "[data-menu-trigger]", scope))
        await setOpen(!open.value);
      else if (!keepOpen && closesMenu(event.target, root.value ?? null)) await setOpen(false);
    });

    const onKeydown = $(async (event: KeyboardEvent) => {
      if (!open.value) return;
      if (event.key === "Escape" && !inSubmenu(event.target, root.value ?? null)) {
        await setOpen(false);
        ownPart(root.value ?? null, "[data-menu-trigger]", scope)?.focus();
      } else if (event.key === "Tab") {
        await setOpen(false);
      }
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
        class={["relative inline-block text-left", className]}
        data-dropdown="true"
        data-state={isOpen.value ? "open" : "closed"}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        onKeyDown$={[$((event: KeyboardEvent) => onKeydown(event)), onKeyDown$]}
        style={style}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=DropdownMenu.tsx.map
