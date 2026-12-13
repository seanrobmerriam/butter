import { ownTarget } from "../lib/dom";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

export interface MenubarRadioGroupProps {
  /** The item selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
}

export interface MenubarRadioGroupModels {
  value?: string;
  onValueChange?: (value: string) => void;
}

export interface MenubarRadioGroupSlots {
  children?: JSX.Element;
}

export const MenubarRadioValueKey = createContext<{ readonly value: string }>();

export default function MenubarRadioGroup(
  rawProps: MenubarRadioGroupProps &
    MenubarRadioGroupModels &
    MenubarRadioGroupSlots &
    Omit<ComponentProps<"div">, "defaultValue" | "children" | "value" | "style" | "onClick"> & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { defaultValue: "" } satisfies Partial<MenubarRadioGroupProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "defaultValue",
    "children",
    "value",
    "onValueChange",
    "class",
    "onClick",
  ]);

  const [localValue, setLocalValue] = createSignal<string>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const selected = createMemo(() => value() ?? props.defaultValue);

  function onClick(event: MouseEvent) {
    const item = ownTarget(
      event.target,
      event.currentTarget,
      "[data-menu-radio-item]",
      "[data-menu-radio-group]",
    );
    const next = item?.dataset["value"];
    if (next !== undefined && !item?.hasAttribute("data-disabled")) setValue(next);
  }

  return (
    <MenubarRadioValueKey.Provider
      value={{
        get value() {
          return selected();
        },
      }}
    >
      <div
        role="presentation"
        class={props.class ? `contents ${props.class}` : "contents"}
        data-menu-radio-group="true"
        onClick={(event) => {
          onClick(event);
          props.onClick?.(event);
        }}
        {...others}
      >
        <div role="group">{props.children}</div>
      </div>
    </MenubarRadioValueKey.Provider>
  );
}
//# sourceMappingURL=MenubarRadioGroup.tsx.map
