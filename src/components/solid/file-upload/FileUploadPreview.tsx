import { KeyedFor } from "../_unframework/KeyedFor";
import { FileUploadFilesKey } from "./FileUpload";
import { formatFileSize } from "./files";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export default function FileUploadPreview(
  props: Omit<ComponentProps<"div">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class"]);

  const none = createMemo((): File[] => []);
  const files = useContext(FileUploadFilesKey) ?? {
    get value() {
      return none();
    },
  };

  return (
    <div
      class={props.class ? `flex flex-col gap-2 ${props.class}` : "flex flex-col gap-2"}
      data-file-upload-preview="true"
      {...others}
    >
      <KeyedFor each={files.value} by={(file, index) => `${file.name}-${file.size}-${index}`}>
        {(file) => (
          <div class="flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm">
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
            <span class="flex-1 truncate">{file.value.name}</span>
            <span class="text-muted-foreground text-xs">{formatFileSize(file.value.size)}</span>
            <button
              type="button"
              class="text-muted-foreground hover:text-foreground"
              aria-label={`Remove ${file.value.name}`}
              data-file-upload-remove="true"
              data-index={file.index}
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
        )}
      </KeyedFor>
    </div>
  );
}
//# sourceMappingURL=FileUploadPreview.tsx.map
