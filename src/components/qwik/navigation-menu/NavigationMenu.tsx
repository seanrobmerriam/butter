import { ownTarget } from "../lib/dom";
import { contentLinks, itemTrigger, leftItem } from "./nav";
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

const scope = "[data-navigation-menu]";
const CLOSE_DELAY = 150;

export const NavigationMenuActiveKey = createContextId<ReadonlySignal<string | null>>(
  "astroaccess.navigation-menu.active",
);

function itemOf(target: EventTarget | null, self: EventTarget | null): string | null {
  return ownTarget(target, self, "[data-navigation-menu-item]", scope)?.dataset["itemId"] ?? null;
}

export default component$<
  Omit<PropsOf<"nav">, "class" | "style" | "ref"> & {
    class?: ClassList;
    style?: CSSProperties;
    ref?: Signal<Element | undefined>;
  }
>(({ class: className, style, ref, ...attributes }) => {
  const root = useSignal<HTMLElement>();
  const active = useSignal<string | null>(null);
  const timer = useSignal<ReturnType<typeof setTimeout> | null>(null);
  const current = useComputed$(() => active.value);

  useContextProvider(NavigationMenuActiveKey, current);

  const cancelClose = $(() => {
    clearTimeout(timer.value ?? undefined);
    timer.value = null;
  });

  const scheduleClose = $(async () => {
    await cancelClose();
    timer.value = setTimeout(() => {
      active.value = null;
    }, CLOSE_DELAY);
  });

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

  const onClick = $(async (event: MouseEvent, element: Element) => {
    const self = element;
    if (!ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)) return;
    const item = itemOf(event.target, self);
    await cancelClose();
    // Hovering or tapping opens the panel before its click arrives, so only a keyboard click (detail 0) closes it.
    active.value = event.detail === 0 && active.value === item ? null : item;
  });

  const onOver = $(async (target: EventTarget | null, self: EventTarget | null) => {
    const item = itemOf(target, self);
    await cancelClose();
    if (item !== null && itemTrigger(root.value ?? null, item)) active.value = item;
  });

  const onFocusout = $(async (next: EventTarget | null) => {
    if (leftItem(root.value ?? null, active.value, next)) await scheduleClose();
  });

  const onKeydown = $((event: KeyboardEvent, element: Element) => {
    const self = element;
    const item = itemOf(event.target, self);
    if (event.key === "Escape" && active.value !== null) {
      const open = active.value;
      active.value = null;
      itemTrigger(root.value ?? null, open)?.focus();
    } else if (
      event.key === "ArrowDown" &&
      item !== null &&
      ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)
    ) {
      active.value = item;
      setTimeout(() => contentLinks(root.value ?? null, item)[0]?.focus());
    } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && item !== null) {
      const links = contentLinks(root.value ?? null, item);
      const index = links.findIndex((link) => link === event.target);
      if (index === -1) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      links[(index + step + links.length) % links.length]?.focus();
    }
  });

  useVisibleTask$(
    ({ cleanup }) => {
      cleanup(() => {
        document.removeEventListener("click", onDocumentClick);
        clearTimeout(timer.value ?? undefined);
        timer.value = null;
      });
    },
    { strategy: "document-ready" },
  );

  return (
    <nav
      ref={(element) => {
        root.value = element;
        if (ref) ref.value = element;
      }}
      class={["relative z-10 flex max-w-max flex-1 items-center justify-center", className]}
      data-navigation-menu="true"
      style={style}
      {...attributes}
    >
      <div
        role="presentation"
        class="contents"
        onClick$={(event, element) => onClick(event, element)}
        onMouseOver$={(event, element) => onOver(event.target, element)}
        onFocusIn$={() => cancelClose()}
        onMouseLeave$={() => scheduleClose()}
        onFocusOut$={(event) => onFocusout(event.relatedTarget)}
        onKeyDown$={[
          sync$((event: KeyboardEvent) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") event.preventDefault();
          }),
          $(async (event: KeyboardEvent, element: Element) => {
            await onKeydown(event, element);
          }),
        ]}
      >
        <Slot />
      </div>
    </nav>
  );
});
//# sourceMappingURL=NavigationMenu.tsx.map
