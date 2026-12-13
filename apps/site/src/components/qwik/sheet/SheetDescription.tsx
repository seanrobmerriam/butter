import { SheetIdsKey } from "./Sheet";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"p">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const ids = useContext(SheetIdsKey, (provided?) => provided);

  return (
    <p
      id={ids?.description}
      class={["text-sm text-muted-foreground", className]}
      data-sheet-description="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </p>
  );
});
//# sourceMappingURL=SheetDescription.tsx.map
