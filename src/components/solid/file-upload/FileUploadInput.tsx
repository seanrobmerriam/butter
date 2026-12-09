import { FileUploadOptionsKey } from "./FileUpload";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface FileUploadInputProps {
  name?: string;
}

export default function FileUploadInput(
  props: FileUploadInputProps &
    Omit<ComponentProps<"input">, "name" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["name", "class"]);

  const options = useContext(FileUploadOptionsKey);

  return (
    <input
      type="file"
      name={props.name}
      multiple={options?.multiple ?? false}
      accept={options?.accept || undefined}
      disabled={options?.disabled ?? false}
      class={props.class ? `sr-only ${props.class}` : "sr-only"}
      tabindex="-1"
      data-file-upload-input="true"
      {...others}
    />
  );
}
//# sourceMappingURL=FileUploadInput.tsx.map
