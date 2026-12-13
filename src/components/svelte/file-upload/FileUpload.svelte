<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownPart, ownTarget } from "../lib/dom";
  import { droppedFiles, inputFiles, setInputFiles, validateFiles } from "./files";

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

  const scope = "[data-file-upload]";

  export const FileUploadFilesKey = Symbol("astroaccess.file-upload.files") as symbol & {
    readonly __value: { readonly value: File[] };
  };
  export const FileUploadOptionsKey = Symbol("astroaccess.file-upload.options") as symbol & {
    readonly __value: { readonly value: FileUploadOptions | undefined };
  };
</script>

<script lang="ts">
  import { type Snippet, setContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "multiple"
    | "accept"
    | "maxSize"
    | "disabled"
    | "onreject"
    | "files"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    FileUploadProps & {
      onreject?: (messages: string[]) => void;
      files?: File[];
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    multiple = false,
    accept = "",
    maxSize = 0,
    disabled = false,
    onreject,
    files = $bindable([]),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    onchange,
    ondrop,
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let errors = $state.raw<string[]>([]);
  const current = $derived(files);

  setContext(
    FileUploadFilesKey,
    refObject(() => current),
  );

  const context = $derived.by((): FileUploadOptions | undefined => ({
    multiple,
    accept,
    disabled,
  }));

  setContext(
    FileUploadOptionsKey,
    refObject(() => context),
  );

  function input(): HTMLInputElement | null {
    const part = ownPart(root, "[data-file-upload-input]", scope);
    return part instanceof HTMLInputElement ? part : null;
  }

  function accept_(incoming: FileList | null) {
    if (disabled || !incoming) return;
    const { valid, rejected } = validateFiles(incoming, accept, maxSize);
    const next = multiple ? valid : valid.slice(0, 1);
    files = next;
    errors = rejected.map((rejection) => rejection.message);
    setInputFiles(input(), next);
    if (rejected.length > 0) onreject?.(errors);
  }

  function remove(index: number) {
    const next = files.filter((_, i) => i !== index);
    files = next;
    setInputFiles(input(), next);
  }

  function onClick(event: MouseEvent) {
    const self = event.currentTarget;
    const removeButton = ownTarget(event.target, self, "[data-file-upload-remove]", scope);
    if (removeButton) {
      remove(Number(removeButton.dataset["index"] ?? "-1"));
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

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  role="presentation"
  class={["file-upload", className]}
  data-file-upload="true"
  data-disabled={disabled ? "true" : undefined}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  onchange={(event) => {
    onChange(event);
    onchange?.(event);
  }}
  ondrop={(event) => {
    onDrop(event);
    ondrop?.(event);
  }}
  {style}
  {...attributes}
>{@render children?.()}{#if errors.length > 0}<div
  data-file-upload-error="true"
  role="alert"
  class="space-y-1 text-sm text-destructive"
>{#each errors as message, index (index)}<p>{message}</p>{/each}</div>{/if}</div>
