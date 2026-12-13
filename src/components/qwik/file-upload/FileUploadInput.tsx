import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useComputed$,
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
  const alone = useComputed$((): FileUploadOptions | undefined => undefined);
  const options = useContext(FileUploadOptionsKey, (provided?) =>
    provided === undefined ? alone : provided,
  );

  return (
    <input
      type="file"
      name={name}
      multiple={options.value?.multiple ?? false}
      accept={options.value?.accept || undefined}
      disabled={options.value?.disabled ?? false}
      class={["sr-only", className]}
      tabIndex={-1}
      data-file-upload-input="true"
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=FileUploadInput.tsx.map
