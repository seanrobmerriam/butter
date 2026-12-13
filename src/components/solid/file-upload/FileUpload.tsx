import { KeyedFor } from "../_unframework/KeyedFor";
import { ownPart, ownTarget } from "../lib/dom";
import { droppedFiles, inputFiles, setInputFiles, validateFiles } from "./files";
import {
  type ComponentProps,
  type JSX,
  Show,
  createContext,
  createMemo,
  createSignal,
  mergeProps,
  onCleanup,
  splitProps,
} from "solid-js";

export interface FileUploadOptions {
  multiple: boolean;
  accept: string;
  disabled: boolean;
}

export interface FileUploadProps {
  multiple?: boolean;
  /** Accepted types: extensions (`.png`), wildcards (`image/*`) or exact types, comma-separated. */
  accept?: string;
  /** Maximum file size in bytes. */
  maxSize?: number;
  disabled?: boolean;
}

export interface FileUploadEvents {
  onReject?: (messages: string[]) => void;
}

export interface FileUploadModels {
  files?: File[];
  onFilesChange?: (value: File[]) => void;
}

export interface FileUploadSlots {
  children?: JSX.Element;
}

export const FileUploadFilesKey = createContext<{ readonly value: File[] }>();

export const FileUploadOptionsKey = createContext<{
  readonly value: FileUploadOptions | undefined;
}>();

const scope = "[data-file-upload]";

export default function FileUpload(
  rawProps: FileUploadProps &
    FileUploadEvents &
    FileUploadModels &
    FileUploadSlots &
    Omit<
      ComponentProps<"div">,
      | "multiple"
      | "accept"
      | "maxSize"
      | "disabled"
      | "children"
      | "files"
      | "style"
      | "onClick"
      | "onChange"
      | "onDrop"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onChange?: Extract<ComponentProps<"div">["onChange"], (event: never) => void>;
      onDrop?: Extract<ComponentProps<"div">["onDrop"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { multiple: false, accept: "", maxSize: 0, disabled: false } satisfies Partial<FileUploadProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "multiple",
    "accept",
    "maxSize",
    "disabled",
    "onReject",
    "children",
    "files",
    "onFilesChange",
    "class",
    "onClick",
    "onChange",
    "onDrop",
  ]);

  const [localFiles, setLocalFiles] = createSignal<File[]>([]);
  const files = () => (props.files === undefined ? localFiles() : props.files);

  function setFiles(next: File[]) {
    setLocalFiles(next);
    props.onFilesChange?.(next);
  }

  let root: HTMLDivElement | null = null;
  const [errors, setErrors] = createSignal<string[]>([]);
  const current = createMemo(() => files());
  const context = createMemo((): FileUploadOptions | undefined => ({
    multiple: props.multiple,
    accept: props.accept,
    disabled: props.disabled,
  }));

  function input(): HTMLInputElement | null {
    const part = ownPart(root, "[data-file-upload-input]", scope);
    return part instanceof HTMLInputElement ? part : null;
  }

  function accept_(incoming: FileList | null) {
    if (props.disabled || !incoming) return;
    const { valid, rejected } = validateFiles(incoming, props.accept, props.maxSize);
    const next = props.multiple ? valid : valid.slice(0, 1);
    setFiles(next);
    setErrors(rejected.map((rejection) => rejection.message));
    setInputFiles(input(), next);
    if (rejected.length > 0) props.onReject?.(errors());
  }

  function remove(index: number) {
    const next = files().filter((_, i) => i !== index);
    setFiles(next);
    setInputFiles(input(), next);
  }

  function onClick(event: MouseEvent) {
    const self = event.currentTarget;
    const removeButton = ownTarget(event.target, self, "[data-file-upload-remove]", scope);
    if (removeButton) {
      remove(Number(removeButton.dataset["index"] ?? "-1"));
      return;
    }
    if (props.disabled) return;
    if (
      ownTarget(
        event.target,
        self,
        "[data-file-upload-trigger], [data-file-upload-dropzone]",
        scope,
      )
    )
      input()?.click();
  }

  function onChange(event: Event) {
    if (ownTarget(event.target, event.currentTarget, "[data-file-upload-input]", scope))
      accept_(inputFiles(event.target));
  }

  function onDrop(event: DragEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-file-upload-dropzone]", scope)) {
      accept_(droppedFiles(event.dataTransfer));
    }
  }

  return (
    <FileUploadFilesKey.Provider
      value={{
        get value() {
          return current();
        },
      }}
    >
      <FileUploadOptionsKey.Provider
        value={{
          get value() {
            return context();
          },
        }}
      >
        <div
          ref={(element) => {
            root = element;
            onCleanup(() => {
              root = null;
            });
          }}
          role="presentation"
          class={props.class ? `file-upload ${props.class}` : "file-upload"}
          data-file-upload="true"
          data-disabled={props.disabled ? "true" : undefined}
          onClick={(event) => {
            onClick(event);
            props.onClick?.(event);
          }}
          onChange={(event) => {
            onChange(event);
            props.onChange?.(event);
          }}
          onDrop={(event) => {
            onDrop(event);
            props.onDrop?.(event);
          }}
          {...others}
        >
          {props.children}
          <Show when={errors().length > 0}>
            <div
              data-file-upload-error="true"
              role="alert"
              class="space-y-1 text-sm text-destructive"
            >
              <KeyedFor each={errors()} by={(message, index) => index}>
                {(message) => <p>{message.value}</p>}
              </KeyedFor>
            </div>
          </Show>
        </div>
      </FileUploadOptionsKey.Provider>
    </FileUploadFilesKey.Provider>
  );
}
//# sourceMappingURL=FileUpload.tsx.map
