import { DialogIdsKey } from "./Dialog";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const ids = useContext(DialogIdsKey, (provided?) => provided);

  return (
    <div
      id={ids?.description}
      class={["text-sm text-muted-foreground", className]}
      data-dialog-description="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=DialogDescription.tsx.map
