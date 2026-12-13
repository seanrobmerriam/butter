import { cx } from "../_unframework/cx";
import { listen } from "../_unframework/listen";
import { mergeRefs } from "../_unframework/mergeRefs";
import { clickTarget, ownTarget } from "../lib/dom";
import { itemByValue, selectableItems, stepActive } from "./match";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
  createContext,
  useEffect,
  useEffectEvent,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

export interface CommandState {
  /** What the CommandInput holds. */
  query: string;
  /** The highlighted item's value. */
  active: string;
  /** How many items match the query. */
  matches: number;
}

export interface CommandEvents {
  onSelect?: (value: string) => void;
}

export interface CommandSlots {
  children?: ReactNode;
}

export type CommandAttributes = Omit<ComponentPropsWithRef<"div">, "onSelect" | "children">;

const scope = "[data-command]";

export const CommandStateKey = createContext<{ readonly value: CommandState } | undefined>(
  undefined,
);

export const CommandIdKey = createContext<string | undefined>(undefined);

export default function Command({
  onSelect,
  children,
  className,
  style,
  onInput: onInput_1,
  onClick: onClick_1,
  onMouseOver,
  onKeyDown,
  ref,
  ...attributes
}: CommandEvents & CommandSlots & CommandAttributes) {
  const root = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const queryRef = useRef(query);
  const [active, setActive] = useState("");
  const activeRef = useRef(active);
  const [matches, setMatches] = useState(0);
  const matchesRef = useRef(matches);
  const id = `uf-id-${useId()}`;
  const state = useMemo(
    (): CommandState => ({ query: query, active: active, matches: matches }),
    [query, active, matches],
  );
  const commandStateValue = refObject(state);
  const [commandIdValue] = useState(id);

  function refresh() {
    const items = selectableItems(root.current);
    matchesRef.current = items.length;
    setMatches(matchesRef.current);
    if (!items.some((item) => item.dataset["value"] === activeRef.current)) {
      activeRef.current = items[0]?.dataset["value"] ?? "";
      setActive(activeRef.current);
    }
  }

  const onMount = useEffectEvent(() => refresh());
  useEffect(() => {
    onMount();
  }, []);

  const previousQuery = useRef(query);
  const onQueryChange = useEffectEvent(() => refresh());
  useEffect(() => {
    const previous = previousQuery.current;
    if (Object.is(previous, query)) return;
    previousQuery.current = query;
    onQueryChange();
  }, [query]);

  function onInput(event: SyntheticEvent) {
    const target = event.target;
    if (
      target instanceof HTMLInputElement &&
      ownTarget(target, event.currentTarget, "[data-command-input]", scope)
    ) {
      queryRef.current = target.value;
      setQuery(queryRef.current);
    }
  }

  function onClick(event: MouseEvent) {
    const item = ownTarget(event.target, event.currentTarget, "[data-command-item]", scope);
    const value = item?.dataset["value"];
    if (value === undefined || item?.dataset["disabled"] === "true") return;
    activeRef.current = value;
    setActive(activeRef.current);
    onSelect?.(value);
  }

  function onPoint(target: EventTarget | null, self: EventTarget | null) {
    const value = ownTarget(target, self, "[data-command-item]", scope)?.dataset["value"];
    if (value !== undefined) {
      activeRef.current = value;
      setActive(activeRef.current);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      activeRef.current =
        stepActive(root.current, activeRef.current, event.key === "ArrowDown" ? 1 : -1) ??
        activeRef.current;
      setActive(activeRef.current);
    } else if (event.key === "Enter") {
      clickTarget(itemByValue(root.current, activeRef.current));
    }
  }

  const [rootListeners] = useState(() => (element: HTMLDivElement | null) => {
    root.current = element;
    const stop = listen(element, "focusin", (event) => onPoint(event.target, event.currentTarget));
    return () => {
      root.current = null;
      stop();
    };
  });

  const rootRef = useMemo(() => mergeRefs(rootListeners, ref), [rootListeners, ref]);

  return (
    <CommandStateKey value={commandStateValue}>
      <CommandIdKey value={commandIdValue}>
        <div
          ref={rootRef}
          role="presentation"
          className={cx(
            "flex h-full w-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground",
            className,
          )}
          data-command="true"
          onInput={(event) => {
            onInput(event);
            onInput_1?.(event);
          }}
          onClick={(event) => {
            onClick(event);
            onClick_1?.(event);
          }}
          onMouseOver={(event) => {
            onPoint(event.target, event.currentTarget);
            onMouseOver?.(event);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter")
              event.preventDefault();
            onKeydown(event);
            onKeyDown?.(event);
          }}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </CommandIdKey>
    </CommandStateKey>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=Command.tsx.map
