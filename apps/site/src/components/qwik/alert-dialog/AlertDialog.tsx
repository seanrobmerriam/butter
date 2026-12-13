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

export interface AlertDialogIds {
  content: string;
  title: string;
  description: string;
}

export interface AlertDialogModels {
  open?: boolean;
  onOpenChange$?: QRL<(open: boolean) => void>;
}

const scope = "[data-alert-dialog]";

export const AlertDialogOpenKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.alert-dialog.open",
);
export const AlertDialogIdsKey = createContextId<AlertDialogIds>("astroaccess.alert-dialog.ids");

export default component$<
  AlertDialogModels &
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
    const returnFocus = useSignal<HTMLElement | null>(null);
    const id = "uf-id-" + useId();
    const isOpen = useComputed$(() => open.value);

    useContextProvider(AlertDialogOpenKey, isOpen);

    useContextProvider(AlertDialogIdsKey, {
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
          focusFirst(ownPart(root.value ?? null, "[data-alert-dialog-content]", scope));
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
      if (ownTarget(target, self, "[data-alert-dialog-trigger]", scope)) await setOpen(true);
      else if (
        ownTarget(target, self, "[data-alert-dialog-action]", scope) ||
        ownTarget(target, self, "[data-alert-dialog-cancel]", scope)
      )
        await setOpen(false);
    });

    const onKeydown = $(async (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        open.value &&
        inOwnModal(event.target, ownPart(root.value ?? null, "[data-alert-dialog-content]", scope))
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
        data-alert-dialog="true"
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
//# sourceMappingURL=AlertDialog.tsx.map
