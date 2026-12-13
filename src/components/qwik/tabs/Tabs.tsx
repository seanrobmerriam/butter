import { ownTarget } from "../lib/dom";
import { readSearchParam, writeSearchParam } from "./url";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type ReadonlySignal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContextProvider,
  useId,
  useSignal,
  useTask$,
  useVisibleTask$,
} from "@qwik.dev/core";

export type TabsOrientation = "horizontal" | "vertical";

export interface TabsContext {
  /** Prefix of the trigger and panel ids, which add the tab's value. */
  idBase: string;
  orientation: TabsOrientation;
}

export interface TabsProps {
  /** The tab selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  orientation?: TabsOrientation;
  /**
   * Sync the active tab with a URL search param of this name, so the
   * selected tab survives reloads and can be shared as a link.
   */
  syncKey?: string;
}

export interface TabsModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
}

const scope = "[data-tabs]";

export const TabsValueKey = createContextId<ReadonlySignal<string>>("astroaccess.tabs.value");
export const TabsContextKey = createContextId<ReadonlySignal<TabsContext | undefined>>(
  "astroaccess.tabs.context",
);

export default component$<
  TabsProps &
    TabsModels &
    Omit<
      PropsOf<"div">,
      "defaultValue" | "orientation" | "syncKey" | "value" | "onValueChange$" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    defaultValue = "",
    orientation = "horizontal",
    syncKey,
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    onClick$,
    ...attributes
  }) => {
    const valueLocal = useSignal<string>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const id = "uf-id-" + useId();
    const selected = useComputed$(() => value.value ?? defaultValue);

    useContextProvider(TabsValueKey, selected);

    const context = useComputed$((): TabsContext | undefined => ({ idBase: id, orientation }));

    useContextProvider(TabsContextKey, context);

    useVisibleTask$(
      async () => {
        const fromUrl = syncKey ? readSearchParam(syncKey) : null;
        if (fromUrl) await setValue(fromUrl);
      },
      { strategy: "document-ready" },
    );

    const previousSelected = useSignal(() => selected.value);
    useTask$(
      ({ track }) => {
        const next = track(selected);
        if (Object.is(next, previousSelected.value)) return;
        previousSelected.value = next;
        if (syncKey) writeSearchParam(syncKey, next);
      },
      { deferUpdates: false },
    );

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const trigger = ownTarget(event.target, element, "[data-tabs-trigger]", scope);
      const next = trigger?.dataset["value"];
      if (next !== undefined && !trigger?.hasAttribute("disabled")) await setValue(next);
    });

    return (
      <div
        role="presentation"
        class={[
          "w-full",
          orientation === "vertical" ? "grid grid-cols-1 lg:grid-cols-2 gap-4" : null,
          className,
        ]}
        data-tabs="true"
        data-orientation={orientation}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        style={style}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=Tabs.tsx.map
