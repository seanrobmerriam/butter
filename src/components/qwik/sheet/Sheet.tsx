import {
  activeElement,
  focusFirst,
  inOwnModal,
  lockScroll,
  ownPart,
  ownTarget,
  unlockScroll,
} from "../lib/dom";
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
  useContextProvider,
  useId,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

export interface SheetIds {
  content: string;
  title: string;
  description: string;
}

export interface SheetProps {
  /** Milliseconds the panel takes to slide in and out. */
  duration?: number;
}

export interface SheetModels {
  open?: boolean;
  onOpenChange$?: QRL<(open: boolean) => void>;
}

const scope = "[data-sheet]";

export const SheetOpenKey = createContextId<ReadonlySignal<boolean>>("astroaccess.sheet.open");
export const SheetIdsKey = createContextId<SheetIds>("astroaccess.sheet.ids");
export const SheetDurationKey = createContextId<ReadonlySignal<number>>(
  "astroaccess.sheet.duration",
);

export default component$<
  SheetProps &
    SheetModels &
    Omit<PropsOf<"div">, "duration" | "open" | "onOpenChange$" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(
  ({
    duration = 500,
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
    const returnFocus = useSignal<HTMLElement | null>(null);
    const id = "uf-id-" + useId();
    const isOpen = useComputed$(() => open.value);
    const slideDuration = useComputed$(() => duration);

    useContextProvider(SheetOpenKey, isOpen);

    useContextProvider(SheetDurationKey, slideDuration);

    useContextProvider(SheetIdsKey, {
      content: `${id}-content`,
      title: `${id}-title`,
      description: `${id}-description`,
    });

    const previousOpen = useSignal(() => open.value);
    useVisibleTask$(
      ({ track }) => {
        const value = track(open);
        if (Object.is(value, previousOpen.value)) return;
        previousOpen.value = value;
        if (value) {
          returnFocus.value = activeElement();
          lockScroll();
          focusFirst(ownPart(root.value ?? null, "[data-sheet-content]", scope));
        } else {
          unlockScroll();
          returnFocus.value?.focus();
          returnFocus.value = null;
        }
      },
      { strategy: "document-ready" },
    );

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const target = event.target;
      const self = element;
      if (ownTarget(target, self, "[data-sheet-trigger]", scope)) await setOpen(true);
      else if (
        ownTarget(target, self, "[data-sheet-close]", scope) ||
        ownTarget(target, self, "[data-sheet-overlay]", scope)
      )
        await setOpen(false);
    });

    const onKeydown = $(async (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        open.value &&
        inOwnModal(event.target, ownPart(root.value ?? null, "[data-sheet-content]", scope))
      ) {
        await setOpen(false);
      }
    });

    useVisibleTask$(
      ({ cleanup }) => {
        cleanup(() => {
          if (open.value) unlockScroll();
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
        data-sheet="true"
        data-state={isOpen.value ? "open" : "closed"}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        onKeyDown$={[$((event: KeyboardEvent) => onKeydown(event)), onKeyDown$]}
        class={className}
        style={style}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=Sheet.tsx.map
