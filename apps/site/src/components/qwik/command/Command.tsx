import { clickTarget, ownTarget } from "../lib/dom";
import { itemByValue, selectableItems, stepActive } from "./match";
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
  sync$,
  useComputed$,
  useContextProvider,
  useId,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

export interface CommandState {
  /** What the CommandInput holds. */
  query: string;
  /** The highlighted item's value. */
  active: string;
  /** How many items match the query. */
  matches: number;
}

export interface CommandEvents {
  onSelect$?: QRL<(value: string) => void>;
}

const scope = "[data-command]";

export const CommandStateKey = createContextId<ReadonlySignal<CommandState>>(
  "astroaccess.command.state",
);
export const CommandIdKey = createContextId<string>("astroaccess.command.id");

export default component$<
  CommandEvents &
    Omit<PropsOf<"div">, "onSelect$" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(
  ({
    onSelect$,
    class: className,
    style,
    onInput$,
    onClick$,
    onMouseOver$,
    onFocusIn$,
    onKeyDown$,
    ref,
    ...attributes
  }) => {
    const root = useSignal<HTMLDivElement>();
    const query = useSignal("");
    const active = useSignal("");
    const matches = useSignal(0);
    const id = "uf-id-" + useId();
    const state = useComputed$((): CommandState => ({
      query: query.value,
      active: active.value,
      matches: matches.value,
    }));

    useContextProvider(CommandStateKey, state);

    useContextProvider(CommandIdKey, id);

    useVisibleTask$(
      () => {
        const items = selectableItems(root.value ?? null);
        matches.value = items.length;
        if (!items.some((item) => item.dataset["value"] === active.value))
          active.value = items[0]?.dataset["value"] ?? "";
      },
      { strategy: "document-ready" },
    );

    const previousQuery = useSignal(() => query.value);
    useVisibleTask$(
      ({ track }) => {
        const value = track(query);
        if (Object.is(value, previousQuery.value)) return;
        previousQuery.value = value;
        const items = selectableItems(root.value ?? null);
        matches.value = items.length;
        if (!items.some((item) => item.dataset["value"] === active.value))
          active.value = items[0]?.dataset["value"] ?? "";
      },
      { strategy: "document-ready" },
    );

    const onInput = $((event: Event, element: Element) => {
      const target = event.target;
      if (
        target instanceof HTMLInputElement &&
        ownTarget(target, element, "[data-command-input]", scope)
      ) {
        query.value = target.value;
      }
    });

    const onClick = $((event: MouseEvent, element: Element) => {
      const item = ownTarget(event.target, element, "[data-command-item]", scope);
      const value = item?.dataset["value"];
      if (value === undefined || item?.dataset["disabled"] === "true") return;
      active.value = value;
      onSelect$?.(value);
    });

    const onPoint = $((target: EventTarget | null, self: EventTarget | null) => {
      const value = ownTarget(target, self, "[data-command-item]", scope)?.dataset["value"];
      if (value !== undefined) active.value = value;
    });

    const onKeydown = $((event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        active.value =
          stepActive(root.value ?? null, active.value, event.key === "ArrowDown" ? 1 : -1) ??
          active.value;
      } else if (event.key === "Enter") {
        clickTarget(itemByValue(root.value ?? null, active.value));
      }
    });

    return (
      <div
        ref={(element) => {
          root.value = element;
          if (ref) ref.value = element;
        }}
        role="presentation"
        class={[
          "flex h-full w-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground",
          className,
        ]}
        data-command="true"
        onInput$={[$((event: InputEvent, element: Element) => onInput(event, element)), onInput$]}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        onMouseOver$={[
          $((event: MouseEvent, element: Element) => onPoint(event.target, element)),
          onMouseOver$,
        ]}
        onFocusIn$={[
          $((event: FocusEvent, element: Element) => onPoint(event.target, element)),
          onFocusIn$,
        ]}
        onKeyDown$={[
          sync$((event: KeyboardEvent) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter")
              event.preventDefault();
          }),
          $(async (event: KeyboardEvent) => {
            await onKeydown(event);
          }),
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
//# sourceMappingURL=Command.tsx.map
