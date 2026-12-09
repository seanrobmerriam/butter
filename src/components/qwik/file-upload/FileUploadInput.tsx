import { FileUploadOptionsKey } from "./FileUpload";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useContext,
} from "@qwik.dev/core";

export interface FileUploadInputProps {
  name?: string;
}

export default component$<
  FileUploadInputProps &
    Omit<PropsOf<"input">, "name" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ name, class: className, style, ...attributes }) => {
  const options = useContext(FileUploadOptionsKey, (provided?) => provided);

  return (
    <input
      type="file"
      name={name}
      multiple={options?.multiple ?? false}
      accept={options?.accept || undefined}
      disabled={options?.disabled ?? false}
      class={["sr-only", className]}
      tabIndex={-1}
      data-file-upload-input="true"
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=FileUploadInput.tsx.map
