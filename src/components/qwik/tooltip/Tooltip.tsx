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

export const TooltipOpenKey = createContextId<ReadonlySignal<boolean>>("astroaccess.tooltip.open");
export const TooltipContentIdKey = createContextId<string>("astroaccess.tooltip.content-id");

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(
  ({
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

    useContextProvider(TooltipOpenKey, isOpen);

    useContextProvider(TooltipContentIdKey, `${id}-content`);

    const clearTimer = $(() => {
      if (timer.value !== null) clearTimeout(timer.value);
      timer.value = null;
    });

    const show = $(async () => {
      await clearTimer();
      timer.value = setTimeout(() => {
        open.value = true;
      }, 0);
    });

    const hide = $(async () => {
      await clearTimer();
      timer.value = setTimeout(() => {
        open.value = false;
      }, 0);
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
        data-tooltip="true"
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
//# sourceMappingURL=Tooltip.tsx.map
