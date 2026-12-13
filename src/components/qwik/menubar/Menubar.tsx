import { ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import { adjacentMenu, menuContent, menuTrigger, stepMegaItem, within } from "./menubar-nav";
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
  sync$,
  useComputed$,
  useConstant,
  useContextProvider,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

const scope = "[data-menubar]";

export const MenubarActiveKey = createContextId<ReadonlySignal<string | null>>(
  "astroaccess.menubar.active",
);

export default component$<
  Omit<PropsOf<"div">, "class" | "style" | "ref"> & {
    class?: ClassList;
    style?: CSSProperties;
    ref?: Signal<Element | undefined>;
  }
>(
  ({
    class: className,
    style,
    onClick$,
    onMouseOver$,
    onFocusIn$,
    onKeyDown$,
    ref,
    ...attributes
  }) => {
    const root = useSignal<HTMLDivElement>();
    const active = useSignal<string | null>(null);
    const current = useComputed$(() => active.value);

    useContextProvider(MenubarActiveKey, current);

    const previousActive = useSignal(() => active.value);
    useVisibleTask$(
      ({ track }) => {
        const menu = track(active);
        if (Object.is(menu, previousActive.value)) return;
        previousActive.value = menu;
        if (menu !== null) focusFirstItem(menuContent(root.value ?? null, menu));
      },
      { strategy: "document-ready" },
    );

    const onDocumentClick = useConstant(() =>
      $((event: MouseEvent) => {
        const target = event.target;
        if (active.value !== null && target instanceof Node && !root.value?.contains(target))
          active.value = null;
      }),
    );

    useVisibleTask$(
      () => {
        document.addEventListener("click", onDocumentClick);
      },
      { strategy: "document-ready" },
    );

    const onClick = $((event: MouseEvent, element: Element) => {
      const trigger = ownTarget(event.target, element, "[data-menubar-trigger]", scope);
      const menu = trigger?.dataset["menuId"];
      if (menu !== undefined) active.value = active.value === menu ? null : menu;
      else if (closesMenu(event.target, root.value ?? null)) active.value = null;
    });

    const follow = $((target: EventTarget | null, self: EventTarget | null) => {
      const menu = ownTarget(target, self, "[data-menubar-trigger]", scope)?.dataset["menuId"];
      if (active.value !== null && menu !== undefined && menu !== active.value) active.value = menu;
    });

    const onKeydown = $((event: KeyboardEvent, element: Element) => {
      const target = event.target;
      if (
        event.key === "Escape" &&
        active.value !== null &&
        !inSubmenu(target, root.value ?? null)
      ) {
        const menu = active.value;
        active.value = null;
        menuTrigger(root.value ?? null, menu)?.focus();
        return;
      }
      if (event.key === "Tab") {
        active.value = null;
        return;
      }
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowDown")
        return;
      // Submenus handle their own arrows.
      if (inSubmenu(target, root.value ?? null) || within(target, "[data-menu-sub-trigger]"))
        return;
      const trigger = ownTarget(target, element, "[data-menubar-trigger]", scope);
      if (event.key === "ArrowDown") {
        const menu = trigger?.dataset["menuId"];
        if (menu !== undefined) active.value = menu;
        return;
      }
      if (within(target, "[data-menu-mega-item]")) {
        stepMegaItem(target, event.key === "ArrowRight" ? 1 : -1);
        return;
      }
      const from = trigger?.dataset["menuId"] ?? active.value;
      if (from === null || from === undefined) return;
      const next = adjacentMenu(root.value ?? null, from, event.key === "ArrowRight" ? 1 : -1);
      if (next === null) return;
      if (trigger && active.value === null) menuTrigger(root.value ?? null, next)?.focus();
      else active.value = next;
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
        role="menubar"
        tabIndex={-1}
        class={["flex h-9 items-center gap-1 rounded-md border bg-background p-1", className]}
        data-menubar="true"
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        onMouseOver$={[
          $((event: MouseEvent, element: Element) => follow(event.target, element)),
          onMouseOver$,
        ]}
        onFocusIn$={[
          $((event: FocusEvent, element: Element) => follow(event.target, element)),
          onFocusIn$,
        ]}
        onKeyDown$={[
          sync$((event: KeyboardEvent) => {
            if (
              event.key === "ArrowLeft" ||
              event.key === "ArrowRight" ||
              event.key === "ArrowDown"
            )
              event.preventDefault();
          }),
          $(async (event: KeyboardEvent, element: Element) => {
            await onKeydown(event, element);
          }),
          onKeyDown$,
        ]}
        style={style}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=Menubar.tsx.map
