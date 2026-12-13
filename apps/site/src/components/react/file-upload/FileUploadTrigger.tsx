import { cx } from "../_unframework/cx";
import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface FileUploadTriggerSlots {
  children?: ReactNode;
}

export type FileUploadTriggerAttributes = Omit<ComponentPropsWithRef<"button">, "children">;

export default function FileUploadTrigger({
  children,
  className,
  style,
  ...attributes
}: FileUploadTriggerSlots & FileUploadTriggerAttributes) {
  const alone = useMemo((): FileUploadOptions | undefined => undefined, []);
  const options = use(FileUploadOptionsKey) ?? refObject(alone);

  return (
    <button
      type="button"
      disabled={options.value?.disabled ?? false}
      className={cx(
        "inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      data-file-upload-trigger="true"
      style={style}
      {...attributes}
    >
      {children ?? "Choose File"}
    </button>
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
//# sourceMappingURL=FileUploadTrigger.tsx.map
