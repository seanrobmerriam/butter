import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type ReadonlySignal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContextProvider,
  useId,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

export interface HoverCardProps {
  /** Milliseconds the pointer or focus rests on the trigger before the card opens. */
  openDelay?: number;
  /** Milliseconds after the pointer or focus leaves before the card closes. */
  closeDelay?: number;
}

export const HoverCardOpenKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.hover-card.open",
);
export const HoverCardContentIdKey = createContextId<string>("astroaccess.hover-card.content-id");

export default component$<
  HoverCardProps &
    Omit<PropsOf<"div">, "openDelay" | "closeDelay" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(
  ({
    openDelay = 200,
    closeDelay = 300,
    class: className,
    style,
    onMouseEnter$,
    onMouseLeave$,
    onFocusIn$,
    onFocusOut$,
    onKeyDown$,
    ...attributes
  }) => {
    const open = useSignal(false);
    const timer = useSignal<ReturnType<typeof setTimeout> | null>(null);
    const id = "uf-id-" + useId();
    const isOpen = useComputed$(() => open.value);

    useContextProvider(HoverCardOpenKey, isOpen);

    useContextProvider(HoverCardContentIdKey, `${id}-content`);

    const clearTimer = $(() => {
      if (timer.value !== null) clearTimeout(timer.value);
      timer.value = null;
    });

    const show = $(async () => {
      await clearTimer();
      timer.value = setTimeout(() => {
        open.value = true;
      }, openDelay);
    });

    const hide = $(async () => {
      await clearTimer();
      timer.value = setTimeout(() => {
        open.value = false;
      }, closeDelay);
    });

    const onKeydown = $(async (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        await clearTimer();
        open.value = false;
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
        role="presentation"
        class={["relative inline-block", className]}
        data-hover-card="true"
        data-state={isOpen.value ? "open" : "closed"}
        onMouseEnter$={[$(() => show()), onMouseEnter$]}
        onMouseLeave$={[$(() => hide()), onMouseLeave$]}
        onFocusIn$={[$(() => show()), onFocusIn$]}
        onFocusOut$={[$(() => hide()), onFocusOut$]}
        onKeyDown$={[$((event: KeyboardEvent) => onKeydown(event)), onKeyDown$]}
        style={style}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=HoverCard.tsx.map
