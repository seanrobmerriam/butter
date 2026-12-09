import { SIDEBAR_TOGGLE, isMobileViewport, readSidebarState, writeSidebarState } from "./toggle";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  Slot,
  component$,
  useComputed$,
  useConstant,
  useSignal,
  useStyles$,
  useTask$,
  useVisibleTask$,
} from "@qwik.dev/core";
import styles from "./Sidebar.uf.tsx.css?inline";

export interface SidebarProps {
  side?: "left" | "right";
  /**
   * true: collapses off-canvas (width 0). "icon": collapses to a 3rem icon
   * rail on desktop (labels hidden). false: cannot collapse.
   */
  collapsible?: boolean | "icon";
  /** Open at first, when `v-model:open` isn't bound. */
  defaultOpen?: boolean;
  /**
   * localStorage key. When set, the open/collapsed state survives page
   * loads (desktop only; mobile always starts closed).
   */
  persist?: string;
}

export interface SidebarModels {
  open?: boolean;
  onOpenChange$?: QRL<(open: boolean) => void>;
}

export default component$<
  SidebarProps &
    SidebarModels &
    Omit<
      PropsOf<"aside">,
      | "side"
      | "collapsible"
      | "defaultOpen"
      | "persist"
      | "open"
      | "onOpenChange$"
      | "class"
      | "style"
      | "ref"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    side = "left",
    collapsible = true,
    defaultOpen = true,
    persist,
    open: openProp,
    onOpenChange$,
    class: className,
    style,
    ...attributes
  }) => {
    useStyles$(styles);

    const openLocal = useSignal<boolean>();
    const open = useComputed$(() => (openProp === undefined ? openLocal.value : openProp));

    const setOpen = $(async (next: boolean) => {
      if (openProp === undefined) openLocal.value = next;
      await onOpenChange$?.(next);
    });

    const panel = useSignal<HTMLElement>();
    const mobile = useSignal(false);
    const isOpen = useComputed$(() => open.value ?? defaultOpen);

    const toggle = useConstant(() =>
      $(async () => {
        await setOpen(!isOpen.value);
      }),
    );

    const onResize = useConstant(() =>
      $(async () => {
        const next = isMobileViewport();
        // On mobile, the sidebar starts closed
        if (next && !mobile.value && isOpen.value) await setOpen(false);
        mobile.value = next;
      }),
    );

    useVisibleTask$(
      async () => {
        async function onResize() {
          const next = isMobileViewport();
          // On mobile, the sidebar starts closed
          if (next && !mobile.value && isOpen.value) await setOpen(false);
          mobile.value = next;
        }

        void onResize();
        // Restore persisted state (desktop only; mobile always starts closed)
        const stored = persist && !mobile.value ? readSidebarState(persist) : null;
        if (stored !== null) await setOpen(stored);
        window.addEventListener("resize", onResize);
        panel.value?.addEventListener(SIDEBAR_TOGGLE, toggle);
      },
      { strategy: "document-ready" },
    );

    const previousIsOpen = useSignal(() => isOpen.value);
    useTask$(
      ({ track }) => {
        const value = track(isOpen);
        if (Object.is(value, previousIsOpen.value)) return;
        previousIsOpen.value = value;
        if (persist && !mobile.value) writeSidebarState(persist, value);
      },
      { deferUpdates: false },
    );

    useVisibleTask$(
      ({ cleanup }) => {
        cleanup(() => {
          window.removeEventListener("resize", onResize);
        });
      },
      { strategy: "document-ready" },
    );

    return (
      <>
        <>
          {mobile.value && isOpen.value ? (
            <div
              class="fixed inset-0 z-40 bg-black/50"
              aria-hidden="true"
              data-sidebar-backdrop="true"
              onClick$={() => setOpen(false)}
              data-uf-4b96b208=""
            />
          ) : null}
        </>
        <aside
          ref={panel}
          class={[
            "sidebar flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-sidebar-border",
            side === "left" ? "border-r" : "border-l",
            className,
          ]}
          data-sidebar="true"
          data-side={side}
          data-state={isOpen.value ? "open" : "closed"}
          data-collapsible={collapsible === "icon" ? "icon" : collapsible ? "true" : "false"}
          data-mobile={mobile.value ? "true" : "false"}
          data-uf-4b96b208=""
          style={style}
          {...restAttributes(attributes)}
        >
          <Slot />
        </aside>
      </>
    );
  },
);

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttributes(attributes: PropsOf<"aside">): PropsOf<"aside"> {
  return Object.fromEntries(
    Object.entries(attributes).filter(([key]) => !key.startsWith("data-uf-")),
  );
}
//# sourceMappingURL=Sidebar.tsx.map
