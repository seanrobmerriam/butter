import { cx } from "../_unframework/cx";
import { FileUploadOptionsKey } from "./FileUpload";
import { type ComponentPropsWithRef, use } from "react";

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
  const options = use(FileUploadOptionsKey);

  return (
    <input
      type="file"
      name={name}
      multiple={options?.multiple ?? false}
      accept={options?.accept || undefined}
      disabled={options?.disabled ?? false}
      className={cx("sr-only", className)}
      tabIndex={-1}
      data-file-upload-input="true"
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=FileUploadInput.tsx.map
