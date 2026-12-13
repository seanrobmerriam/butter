import { focusFirst, ownPart, ownTarget } from "../lib/dom";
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

export interface PopoverModels {
  open?: boolean;
  onOpenChange$?: QRL<(open: boolean) => void>;
}

const scope = "[data-popover]";

export const PopoverOpenKey = createContextId<ReadonlySignal<boolean>>("astroaccess.popover.open");
export const PopoverContentIdKey = createContextId<string>("astroaccess.popover.content-id");

export default component$<
  PopoverModels &
    Omit<PropsOf<"div">, "open" | "onOpenChange$" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(
  ({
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

    useContextProvider(PopoverOpenKey, isOpen);

    useContextProvider(PopoverContentIdKey, `${id}-content`);

    const previousOpen = useSignal(() => open.value);
    useVisibleTask$(
      ({ track }) => {
        const value = track(open);
        if (Object.is(value, previousOpen.value)) return;
        previousOpen.value = value;
        if (value) focusFirst(ownPart(root.value ?? null, "[data-popover-content]", scope));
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
      if (ownTarget(event.target, element, "[data-popover-trigger]", scope))
        await setOpen(!open.value);
    });

    const onKeydown = $(async (event: KeyboardEvent) => {
      if (event.key === "Escape" && open.value) {
        await setOpen(false);
        ownPart(root.value ?? null, "[data-popover-trigger]", scope)?.focus();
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
        class={["relative inline-block", className]}
        data-popover="true"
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
//# sourceMappingURL=Popover.tsx.map
