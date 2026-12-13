<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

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

export const FileUploadFilesKey: InjectionKey<ComputedRef<File[]>> = Symbol(
  "astroaccess.file-upload.files",
);
export const FileUploadOptionsKey: InjectionKey<ComputedRef<FileUploadOptions | undefined>> =
  Symbol("astroaccess.file-upload.options");
</script>

<script setup lang="ts">
import { ownPart, ownTarget } from "../lib/dom";
import { droppedFiles, inputFiles, setInputFiles, validateFiles } from "./files";
import { computed, provide, shallowRef, useTemplateRef } from "vue";

const scope = "[data-file-upload]";

const {
  multiple = false,
  accept = "",
  maxSize = 0,
  disabled = false,
} = defineProps<FileUploadProps>();
const emit = defineEmits<{ reject: [messages: string[]] }>();
defineSlots<{ default?(): unknown }>();
const files = defineModel<File[]>("files", { default: [] });

const root = useTemplateRef<HTMLDivElement>("root");
const errors = shallowRef<string[]>([]);
const current = computed(() => files.value);

provide(FileUploadFilesKey, current);

const context = computed((): FileUploadOptions | undefined => ({ multiple, accept, disabled }));

provide(FileUploadOptionsKey, context);

function input(): HTMLInputElement | null {
  const part = ownPart(root.value, "[data-file-upload-input]", scope);
  return part instanceof HTMLInputElement ? part : null;
}

function accept_(incoming: FileList | null) {
  if (disabled || !incoming) return;
  const { valid, rejected } = validateFiles(incoming, accept, maxSize);
  const next = multiple ? valid : valid.slice(0, 1);
  files.value = next;
  errors.value = rejected.map((rejection) => rejection.message);
  setInputFiles(input(), next);
  if (rejected.length > 0) emit("reject", errors.value);
}

function remove(index: number) {
  const next = files.value.filter((_, i) => i !== index);
  files.value = next;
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
    ownTarget(event.target, self, "[data-file-upload-trigger], [data-file-upload-dropzone]", scope)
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
</script>

<template>
  <div
    ref="root"
    role="presentation"
    class="file-upload"
    data-file-upload="true"
    :data-disabled="disabled ? 'true' : undefined"
    @click="(event) => onClick(event)"
    @change="(event) => onChange(event)"
    @drop="(event) => onDrop(event)"
  >
    <slot />
    <div
      v-if="errors.length > 0"
      data-file-upload-error="true"
      role="alert"
      class="space-y-1 text-sm text-destructive"
    >
      <p v-for="(message, index) in errors" :key="index">{{ message }}</p>
    </div>
  </div>
</template>
