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
  Omit<PropsOf<"h2">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const ids = useContext(DialogIdsKey, (provided?) => provided);

  return (
    <h2
      id={ids?.title}
      class={["text-lg font-semibold leading-none tracking-tight", className]}
      data-dialog-title="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </h2>
  );
});
//# sourceMappingURL=DialogTitle.tsx.map
