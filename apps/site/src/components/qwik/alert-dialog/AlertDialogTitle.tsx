import { AlertDialogIdsKey } from "./AlertDialog";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"h2">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const ids = useContext(AlertDialogIdsKey, (provided?) => provided);

  return (
    <h2
      id={ids?.title}
      class={["text-lg font-semibold", className]}
      data-alert-dialog-title="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </h2>
  );
});
//# sourceMappingURL=AlertDialogTitle.tsx.map
