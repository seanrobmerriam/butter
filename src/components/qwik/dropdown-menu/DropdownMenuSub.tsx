import { ownPart, ownTarget } from "../lib/dom";
import { focusFirstItem } from "../lib/menu";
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
  useContextProvider,
  useId,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

const scope = "[data-menu-sub]";

export const DropdownMenuSubOpenKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.dropdown-menu.sub-open",
);
export const DropdownMenuSubContentIdKey = createContextId<string>(
  "astroaccess.dropdown-menu.sub-content-id",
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
    onMouseEnter$,
    onMouseLeave$,
    onClick$,
    onKeyDown$,
    ref,
    ...attributes
  }) => {
    const root = useSignal<HTMLDivElement>();
    const open = useSignal(false);
    const byKey = useSignal(false);
    const timer = useSignal<ReturnType<typeof setTimeout> | null>(null);
    const id = "uf-id-" + useId();
    const isOpen = useComputed$(() => open.value);

    useContextProvider(DropdownMenuSubOpenKey, isOpen);

    useContextProvider(DropdownMenuSubContentIdKey, `${id}-content`);

    const previousOpen = useSignal(() => open.value);
    useVisibleTask$(
      ({ track }) => {
        const value = track(open);
        if (Object.is(value, previousOpen.value)) return;
        previousOpen.value = value;
        if (value && byKey.value)
          focusFirstItem(ownPart(root.value ?? null, "[data-menu-sub-content]", scope));
      },
      { strategy: "document-ready" },
    );

    const clearTimer = $(() => {
      if (timer.value !== null) clearTimeout(timer.value);
      timer.value = null;
    });

    const show = $(async () => {
      await clearTimer();
      byKey.value = false;
      open.value = true;
    });

    const hide = $(async () => {
      await clearTimer();
      timer.value = setTimeout(() => {
        open.value = false;
      }, 100);
    });

    const onClick = $((event: MouseEvent, element: Element) => {
      if (ownTarget(event.target, element, "[data-menu-sub-trigger]", scope)) {
        byKey.value = event.detail === 0;
        open.value = true;
      }
    });

    const onKeydown = $((event: KeyboardEvent, element: Element) => {
      const self = element;
      if (
        event.key === "ArrowRight" &&
        ownTarget(event.target, self, "[data-menu-sub-trigger]", scope)
      ) {
        byKey.value = true;
        open.value = true;
      } else if (
        (event.key === "ArrowLeft" || event.key === "Escape") &&
        ownTarget(event.target, self, "[data-menu-sub-content]", scope)
      ) {
        open.value = false;
        ownPart(root.value ?? null, "[data-menu-sub-trigger]", scope)?.focus();
      }
    });

    useVisibleTask$(
      ({ cleanup }) => {
        cleanup(() => {
          if (timer.value !== null) clearTimeout(timer.value);
          timer.value = null;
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
        data-menu-sub="true"
        data-state={isOpen.value ? "open" : "closed"}
        onMouseEnter$={[$(() => show()), onMouseEnter$]}
        onMouseLeave$={[$(() => hide()), onMouseLeave$]}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        onKeyDown$={[
          $((event: KeyboardEvent, element: Element) => onKeydown(event, element)),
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
//# sourceMappingURL=DropdownMenuSub.tsx.map
