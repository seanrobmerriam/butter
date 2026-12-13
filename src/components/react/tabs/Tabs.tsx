import { cx } from "../_unframework/cx";
import { ownTarget } from "../lib/dom";
import { readSearchParam, writeSearchParam } from "./url";
import {
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
  createContext,
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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
  onValueChange?: (value: string | undefined) => void;
}

export interface TabsSlots {
  children?: ReactNode;
}

export type TabsAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "defaultValue" | "orientation" | "syncKey" | "value" | "onValueChange" | "children"
>;

const scope = "[data-tabs]";

export const TabsValueKey = createContext<{ readonly value: string } | undefined>(undefined);

export const TabsContextKey = createContext<
  { readonly value: TabsContext | undefined } | undefined
>(undefined);

export default function Tabs({
  defaultValue = "",
  orientation = "horizontal",
  syncKey,
  value: valueProp,
  onValueChange,
  children,
  className,
  style,
  onClick: onClick_1,
  ...attributes
}: TabsProps & TabsModels & TabsSlots & TabsAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string | undefined }>({ value: undefined });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const id = `uf-id-${useId()}`;
  const selected = useMemo(() => value ?? defaultValue, [value, defaultValue]);
  const tabsValueValue = refObject(selected);
  const context = useMemo(
    (): TabsContext | undefined => ({ idBase: id, orientation }),
    [id, orientation],
  );
  const tabsContextValue = refObject(context);

  const onMount = useEffectEvent(() => {
    const fromUrl = syncKey ? readSearchParam(syncKey) : null;
    if (fromUrl) {
      valueRef.current = fromUrl;
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    }
  });
  useEffect(() => {
    onMount();
  }, []);

  const previousSelected = useRef(selected);
  const onSelectedChange = useEffectEvent((next: typeof selected) => {
    if (syncKey) writeSearchParam(syncKey, next);
  });
  useEffect(() => {
    const previous = previousSelected.current;
    if (Object.is(previous, selected)) return;
    previousSelected.current = selected;
    onSelectedChange(selected);
  }, [selected]);

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-tabs-trigger]", scope);
    const next = trigger?.dataset["value"];
    if (next !== undefined && !trigger?.hasAttribute("disabled")) {
      valueRef.current = next;
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    }
  }

  return (
    <TabsValueKey value={tabsValueValue}>
      <TabsContextKey value={tabsContextValue}>
        <div
          role="presentation"
          className={cx(
            "w-full",
            orientation === "vertical" ? "grid grid-cols-1 lg:grid-cols-2 gap-4" : null,
            className,
          )}
          data-tabs="true"
          data-orientation={orientation}
          onClick={(event) => {
            onClick(event);
            onClick_1?.(event);
          }}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </TabsContextKey>
    </TabsValueKey>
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
//# sourceMappingURL=Tabs.tsx.map
