import { cx } from "../_unframework/cx";
import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload";
import { type ComponentPropsWithRef, use, useMemo } from "react";

export interface FileUploadInputProps {
  name?: string;
}

export type FileUploadInputAttributes = Omit<ComponentPropsWithRef<"input">, "name" | "children">;

export default function FileUploadInput({
  name,
  className,
  style,
  ...attributes
}: FileUploadInputProps & FileUploadInputAttributes) {
  const alone = useMemo((): FileUploadOptions | undefined => undefined, []);
  const options = use(FileUploadOptionsKey) ?? refObject(alone);

  return (
    <input
      type="file"
      name={name}
      multiple={options.value?.multiple ?? false}
      accept={options.value?.accept || undefined}
      disabled={options.value?.disabled ?? false}
      className={cx("sr-only", className)}
      tabIndex={-1}
      data-file-upload-input="true"
      style={style}
      {...attributes}
    />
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
//# sourceMappingURL=FileUploadInput.tsx.map
