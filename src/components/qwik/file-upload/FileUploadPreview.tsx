import { FileUploadFilesKey } from "./FileUpload";
import { formatFileSize } from "./files";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const none = useComputed$((): File[] => []);
  const files = useContext(FileUploadFilesKey, (provided?) =>
    provided === undefined ? none : provided,
  );

  return (
    <div
      class={["flex flex-col gap-2", className]}
      data-file-upload-preview="true"
      style={style}
      {...attributes}
    >
      {files.value.map((file, index) => (
        <div
          key={`${file.name}-${file.size}-${index}`}
          class="flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm"
        >
          <svg
            class="size-4"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          </svg>
          <span class="flex-1 truncate">{file.name}</span>
          <span class="text-muted-foreground text-xs">{formatFileSize(file.size)}</span>
          <button
            type="button"
            class="text-muted-foreground hover:text-foreground"
            aria-label={`Remove ${file.name}`}
            data-file-upload-remove="true"
            data-index={index}
          >
            <svg
              class="size-4"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
});
//# sourceMappingURL=FileUploadPreview.tsx.map
