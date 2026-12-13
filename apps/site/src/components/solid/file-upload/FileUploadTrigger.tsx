import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload";
import {
  type ComponentProps,
  type JSX,
  children,
  createMemo,
  splitProps,
  useContext,
} from "solid-js";

export interface FileUploadTriggerSlots {
  children?: JSX.Element;
}

export default function FileUploadTrigger(
  props: FileUploadTriggerSlots &
    Omit<ComponentProps<"button">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const content = children(() => props.children);
  const alone = createMemo((): FileUploadOptions | undefined => undefined);
  const options = useContext(FileUploadOptionsKey) ?? {
    get value() {
      return alone();
    },
  };

  return (
    <button
      type="button"
      disabled={options.value?.disabled ?? false}
      class={
        props.class
          ? `inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${props.class}`
          : "inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
      }
      data-file-upload-trigger="true"
      {...others}
    >
      {content() ?? "Choose File"}
    </button>
  );
}
//# sourceMappingURL=FileUploadTrigger.tsx.map
