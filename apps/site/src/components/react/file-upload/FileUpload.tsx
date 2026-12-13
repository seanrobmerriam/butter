import { cx } from "../_unframework/cx";
import { listen } from "../_unframework/listen";
import { mergeRefs } from "../_unframework/mergeRefs";
import { ownPart, ownTarget } from "../lib/dom";
import { droppedFiles, inputFiles, setInputFiles, validateFiles } from "./files";
import {
  type ComponentPropsWithRef,
  type DragEvent,
  type MouseEvent,
  type ReactNode,
  createContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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
  children?: ReactNode;
}

export type FileUploadAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "multiple"
  | "accept"
  | "maxSize"
  | "disabled"
  | "onReject"
  | "files"
  | "onFilesChange"
  | "children"
>;

const scope = "[data-file-upload]";

export const FileUploadFilesKey = createContext<{ readonly value: File[] } | undefined>(undefined);

export const FileUploadOptionsKey = createContext<
  { readonly value: FileUploadOptions | undefined } | undefined
>(undefined);

export default function FileUpload({
  multiple = false,
  accept = "",
  maxSize = 0,
  disabled = false,
  onReject,
  files: filesProp,
  onFilesChange,
  children,
  className,
  style,
  onClick: onClick_1,
  onDrop: onDrop_1,
  ref,
  ...attributes
}: FileUploadProps & FileUploadEvents & FileUploadModels & FileUploadSlots & FileUploadAttributes) {
  const multipleRef = useRef(multiple);
  const acceptRef = useRef(accept);
  const maxSizeRef = useRef(maxSize);
  const disabledRef = useRef(disabled);
  const onRejectRef = useRef(onReject);
  useLayoutEffect(() => {
    multipleRef.current = multiple;
    acceptRef.current = accept;
    maxSizeRef.current = maxSize;
    disabledRef.current = disabled;
    onRejectRef.current = onReject;
  });

  const [localFiles, setLocalFiles] = useState<{ value: File[] }>({ value: [] });
  const files = filesProp === undefined ? localFiles.value : filesProp;
  const filesRef = useRef(files);

  useLayoutEffect(() => {
    filesRef.current = files;
  });

  const root = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const errorsRef = useRef(errors);
  const current = useMemo(() => files, [files]);
  const fileUploadFilesValue = refObject(current);
  const context = useMemo(
    (): FileUploadOptions | undefined => ({ multiple, accept, disabled }),
    [multiple, accept, disabled],
  );
  const fileUploadOptionsValue = refObject(context);

  function input(): HTMLInputElement | null {
    const part = ownPart(root.current, "[data-file-upload-input]", scope);
    return part instanceof HTMLInputElement ? part : null;
  }

  function accept_(incoming: FileList | null) {
    if (disabledRef.current || !incoming) return;
    const { valid, rejected } = validateFiles(incoming, acceptRef.current, maxSizeRef.current);
    const next = multipleRef.current ? valid : valid.slice(0, 1);
    filesRef.current = next;
    setLocalFiles({ value: filesRef.current });
    onFilesChange?.(filesRef.current);
    errorsRef.current = rejected.map((rejection) => rejection.message);
    setErrors(errorsRef.current);
    setInputFiles(input(), next);
    if (rejected.length > 0) onRejectRef.current?.(errorsRef.current);
  }

  function remove(index: number) {
    const next = filesRef.current.filter((_, i) => i !== index);
    filesRef.current = next;
    setLocalFiles({ value: filesRef.current });
    onFilesChange?.(filesRef.current);
    setInputFiles(input(), next);
  }

  function onClick(event: MouseEvent) {
    const self = event.currentTarget;
    const removeButton = ownTarget(event.target, self, "[data-file-upload-remove]", scope);
    if (removeButton) {
      remove(Number(removeButton.dataset["index"] ?? "-1"));
      return;
    }
    if (disabledRef.current) return;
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

  const [rootListeners] = useState(() => (element: HTMLDivElement | null) => {
    root.current = element;
    const stop = listen(element, "change", (event) => onChange(event));
    return () => {
      root.current = null;
      stop();
    };
  });

  const rootRef = useMemo(() => mergeRefs(rootListeners, ref), [rootListeners, ref]);

  return (
    <FileUploadFilesKey value={fileUploadFilesValue}>
      <FileUploadOptionsKey value={fileUploadOptionsValue}>
        <div
          ref={rootRef}
          role="presentation"
          className={cx("file-upload", className)}
          data-file-upload="true"
          data-disabled={disabled ? "true" : undefined}
          onClick={(event) => {
            onClick(event);
            onClick_1?.(event);
          }}
          onDrop={(event) => {
            onDrop(event);
            onDrop_1?.(event);
          }}
          style={style}
          {...attributes}
        >
          {children}
          {errors.length > 0 ? (
            <div
              data-file-upload-error="true"
              role="alert"
              className="space-y-1 text-sm text-destructive"
            >
              {errors.map((message, index) => (
                <p key={index}>{message}</p>
              ))}
            </div>
          ) : null}
        </div>
      </FileUploadOptionsKey>
    </FileUploadFilesKey>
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
//# sourceMappingURL=FileUpload.tsx.map
