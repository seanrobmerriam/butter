import { TooltipContentIdKey } from "./Tooltip";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"span">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const contentId = useContext(TooltipContentIdKey, (provided?) => provided);

  return (
    <span
      class={["cursor-default", className]}
      data-tooltip-trigger="true"
      tabIndex={0}
      aria-describedby={contentId}
      style={style}
      {...attributes}
    >
      <Slot />
    </span>
  );
});
//# sourceMappingURL=TooltipTrigger.tsx.map
