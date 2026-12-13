import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface FileUploadInputProps {
  name?: string;
}

export default function FileUploadInput(
  props: FileUploadInputProps &
    Omit<ComponentProps<"input">, "name" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["name", "class"]);

  const alone = createMemo((): FileUploadOptions | undefined => undefined);
  const options = useContext(FileUploadOptionsKey) ?? {
    get value() {
      return alone();
    },
  };

  return (
    <input
      type="file"
      name={props.name}
      multiple={options.value?.multiple ?? false}
      accept={options.value?.accept || undefined}
      disabled={options.value?.disabled ?? false}
      class={props.class ? `sr-only ${props.class}` : "sr-only"}
      tabindex="-1"
      data-file-upload-input="true"
      {...others}
    />
  );
}
//# sourceMappingURL=FileUploadInput.tsx.map
