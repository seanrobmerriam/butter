import { ownTarget } from "../lib/dom";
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
} from "@qwik.dev/core";

export interface CollapsibleModels {
  open?: boolean;
  onOpenChange$?: QRL<(open: boolean) => void>;
}

const scope = "[data-collapsible]";

export const CollapsibleOpenKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.collapsible.open",
);
export const CollapsibleContentIdKey = createContextId<string>(
  "astroaccess.collapsible.content-id",
);

export default component$<
  CollapsibleModels &
    Omit<PropsOf<"div">, "open" | "onOpenChange$" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ open: openProp, onOpenChange$, class: className, style, onClick$, ...attributes }) => {
  const openLocal = useSignal<boolean>(false);
  const open = useComputed$(() => (openProp === undefined ? openLocal.value : openProp));

  const setOpen = $(async (next: boolean) => {
    if (openProp === undefined) openLocal.value = next;
    await onOpenChange$?.(next);
  });

  const id = "uf-id-" + useId();
  const isOpen = useComputed$(() => open.value);

  useContextProvider(CollapsibleOpenKey, isOpen);

  useContextProvider(CollapsibleContentIdKey, `${id}-content`);

  const onClick = $(async (event: MouseEvent, element: Element) => {
    if (ownTarget(event.target, element, "[data-collapsible-trigger]", scope))
      await setOpen(!open.value);
  });

  return (
    <div
      role="presentation"
      class={["w-full", className]}
      data-collapsible="true"
      data-state={isOpen.value ? "open" : "closed"}
      onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=Collapsible.tsx.map
