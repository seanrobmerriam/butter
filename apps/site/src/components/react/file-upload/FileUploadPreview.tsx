import { cx } from "../_unframework/cx";
import { FileUploadFilesKey } from "./FileUpload";
import { formatFileSize } from "./files";
import { type ComponentPropsWithRef, use, useMemo } from "react";

export type FileUploadPreviewAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function FileUploadPreview({
  className,
  style,
  ...attributes
}: FileUploadPreviewAttributes) {
  const none = useMemo((): File[] => [], []);
  const files = use(FileUploadFilesKey) ?? refObject(none);

  return (
    <div
      className={cx("flex flex-col gap-2", className)}
      data-file-upload-preview="true"
      style={style}
      {...attributes}
    >
      {files.value.map((file, index) => (
        <div
          key={`${file.name}-${file.size}-${index}`}
          className="flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm"
        >
          <svg
            className="size-4"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          </svg>
          <span className="flex-1 truncate">{file.name}</span>
          <span className="text-muted-foreground text-xs">{formatFileSize(file.size)}</span>
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground"
            aria-label={`Remove ${file.name}`}
            data-file-upload-remove="true"
            data-index={index}
          >
            <svg
              className="size-4"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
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
//# sourceMappingURL=FileUploadPreview.tsx.map
