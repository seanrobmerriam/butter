import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"button">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const alone = useComputed$((): FileUploadOptions | undefined => undefined);
  const options = useContext(FileUploadOptionsKey, (provided?) =>
    provided === undefined ? alone : provided,
  );

  return (
    <button
      type="button"
      disabled={options.value?.disabled ?? false}
      class={[
        "inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className,
      ]}
      data-file-upload-trigger="true"
      style={style}
      {...attributes}
    >
      <Slot>Choose File</Slot>
    </button>
  );
});
//# sourceMappingURL=FileUploadTrigger.tsx.map
