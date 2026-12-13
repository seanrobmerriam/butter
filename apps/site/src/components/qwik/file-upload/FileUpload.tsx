import { ownPart, ownTarget } from "../lib/dom";
import { droppedFiles, inputFiles, setInputFiles, validateFiles } from "./files";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type ReadonlySignal,
  type Signal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContextProvider,
  useSignal,
} from "@qwik.dev/core";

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
  onReject$?: QRL<(messages: string[]) => void>;
}

export interface FileUploadModels {
  files?: File[];
  onFilesChange$?: QRL<(files: File[]) => void>;
}

const scope = "[data-file-upload]";

export const FileUploadFilesKey = createContextId<ReadonlySignal<File[]>>(
  "astroaccess.file-upload.files",
);
export const FileUploadOptionsKey = createContextId<ReadonlySignal<FileUploadOptions | undefined>>(
  "astroaccess.file-upload.options",
);

export default component$<
  FileUploadProps &
    FileUploadEvents &
    FileUploadModels &
    Omit<
      PropsOf<"div">,
      | "multiple"
      | "accept"
      | "maxSize"
      | "disabled"
      | "onReject$"
      | "files"
      | "onFilesChange$"
      | "class"
      | "style"
      | "ref"
    > & { class?: ClassList; style?: CSSProperties; ref?: Signal<Element | undefined> }
>(
  ({
    multiple = false,
    accept = "",
    maxSize = 0,
    disabled = false,
    onReject$,
    files: filesProp,
    onFilesChange$,
    class: className,
    style,
    onClick$,
    onChange$,
    onDrop$,
    ref,
    ...attributes
  }) => {
    const filesLocal = useSignal<File[]>([]);
    const files = useComputed$(() => (filesProp === undefined ? filesLocal.value : filesProp));

    const setFiles = $(async (next: File[]) => {
      if (filesProp === undefined) filesLocal.value = next;
      await onFilesChange$?.(next);
    });

    const root = useSignal<HTMLDivElement>();
    const errors = useSignal<string[]>([]);
    const current = useComputed$(() => files.value);

    useContextProvider(FileUploadFilesKey, current);

    const context = useComputed$((): FileUploadOptions | undefined => ({
      multiple,
      accept,
      disabled,
    }));

    useContextProvider(FileUploadOptionsKey, context);

    const input = $((): HTMLInputElement | null => {
      const part = ownPart(root.value ?? null, "[data-file-upload-input]", scope);
      return part instanceof HTMLInputElement ? part : null;
    });

    const accept_ = $(async (incoming: FileList | null) => {
      if (disabled || !incoming) return;
      const { valid, rejected } = validateFiles(incoming, accept, maxSize);
      const next = multiple ? valid : valid.slice(0, 1);
      await setFiles(next);
      errors.value = rejected.map((rejection) => rejection.message);
      setInputFiles(await input(), next);
      if (rejected.length > 0) onReject$?.(errors.value);
    });

    const remove = $(async (index: number) => {
      const next = files.value.filter((_, i) => i !== index);
      await setFiles(next);
      setInputFiles(await input(), next);
    });

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const self = element;
      const removeButton = ownTarget(event.target, self, "[data-file-upload-remove]", scope);
      if (removeButton) {
        await remove(Number(removeButton.dataset["index"] ?? "-1"));
        return;
      }
      if (disabled) return;
      if (
        ownTarget(
          event.target,
          self,
          "[data-file-upload-trigger], [data-file-upload-dropzone]",
          scope,
        )
      )
        (await input())?.click();
    });

    const onChange = $(async (event: Event, element: Element) => {
      if (ownTarget(event.target, element, "[data-file-upload-input]", scope))
        await accept_(inputFiles(event.target));
    });

    const onDrop = $(async (event: DragEvent, element: Element) => {
      if (ownTarget(event.target, element, "[data-file-upload-dropzone]", scope)) {
        await accept_(droppedFiles(event.dataTransfer));
      }
    });

    return (
      <div
        ref={(element) => {
          root.value = element;
          if (ref) ref.value = element;
        }}
        role="presentation"
        class={["file-upload", className]}
        data-file-upload="true"
        data-disabled={disabled ? "true" : undefined}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        onChange$={[$((event: Event, element: Element) => onChange(event, element)), onChange$]}
        onDrop$={[$((event: DragEvent, element: Element) => onDrop(event, element)), onDrop$]}
        style={style}
        {...attributes}
      >
        <Slot />
        {errors.value.length > 0 ? (
          <div
            data-file-upload-error="true"
            role="alert"
            class="space-y-1 text-sm text-destructive"
          >
            {errors.value.map((message, index) => (
              <p key={index}>{message}</p>
            ))}
          </div>
        ) : null}
      </div>
    );
  },
);
//# sourceMappingURL=FileUpload.tsx.map
