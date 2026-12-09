import {
  activeElement,
  cancelDefault,
  focusFirst,
  inOwnModal,
  isHotkey,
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
  useConstant,
  useContextProvider,
  useId,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

export interface CommandDialogIds {
  content: string;
  title: string;
  description: string;
}

export interface CommandDialogProps {
  /** Cmd/Ctrl + this key toggles the dialog from anywhere in the page; "" turns it off. */
  hotkey?: string;
}

export interface CommandDialogModels {
  open?: boolean;
  onOpenChange$?: QRL<(open: boolean) => void>;
}

const scope = "[data-command-dialog]";

export const CommandDialogOpenKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.command-dialog.open",
);
export const CommandDialogIdsKey = createContextId<CommandDialogIds>(
  "astroaccess.command-dialog.ids",
);

export default component$<
  CommandDialogProps &
    CommandDialogModels &
    Omit<PropsOf<"div">, "hotkey" | "open" | "onOpenChange$" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(
  ({
    hotkey = "k",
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

    useContextProvider(CommandDialogOpenKey, isOpen);

    useContextProvider(CommandDialogIdsKey, {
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
          focusFirst(ownPart(root.value ?? null, "[data-command-dialog-content]", scope));
        } else {
          unlockScroll();
          returnFocus.value?.focus();
          returnFocus.value = null;
        }
      },
      { strategy: "document-ready" },
    );

    const onHotkey = useConstant(() =>
      $(async (event: KeyboardEvent) => {
        if (!isHotkey(event, hotkey)) return;
        cancelDefault(event);
        await setOpen(!open.value);
      }),
    );

    useVisibleTask$(
      () => {
        document.addEventListener("keydown", onHotkey);
      },
      { strategy: "document-ready" },
    );

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const target = event.target;
      const self = element;
      if (ownTarget(target, self, "[data-command-dialog-trigger]", scope)) await setOpen(true);
      else if (
        ownTarget(target, self, "[data-command-dialog-close]", scope) ||
        ownTarget(target, self, "[data-command-dialog-overlay]", scope) ||
        ownTarget(target, self, "[data-command-item]:not([data-disabled='true'])", scope)
      )
        await setOpen(false);
    });

    const onKeydown = $(async (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        open.value &&
        inOwnModal(
          event.target,
          ownPart(root.value ?? null, "[data-command-dialog-content]", scope),
        )
      ) {
        await setOpen(false);
      }
    });

    useVisibleTask$(
      ({ cleanup }) => {
        cleanup(() => {
          document.removeEventListener("keydown", onHotkey);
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
        data-command-dialog="true"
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
//# sourceMappingURL=CommandDialog.tsx.map
