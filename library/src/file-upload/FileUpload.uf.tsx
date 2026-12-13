import {
	computed,
	defineEmits,
	defineModel,
	defineSlots,
	provide,
	ref,
	useTemplateRef,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { ownPart, ownTarget } from "../lib/dom";
import { droppedFiles, inputFiles, setInputFiles, validateFiles } from "./files";

export interface FileUploadOptions {
	multiple: boolean;
	accept: string;
	disabled: boolean;
}

export const FileUploadFilesKey: InjectionKey<ComputedRef<File[]>> = Symbol("astroaccess.file-upload.files");
export const FileUploadOptionsKey: InjectionKey<ComputedRef<FileUploadOptions | undefined>> = Symbol("astroaccess.file-upload.options");

export interface FileUploadProps {
	multiple?: boolean;
	/** Accepted types: extensions (`.png`), wildcards (`image/*`) or exact types, comma-separated. */
	accept?: string;
	/** Maximum file size in bytes. */
	maxSize?: number;
	disabled?: boolean;
}

const scope = "[data-file-upload]";

/**
 * Picks files (`v-model:files`) from its FileUploadInput, opened by a FileUploadTrigger or a
 * click on the FileUploadDropzone, or dropped on the dropzone. Files that don't match `accept`
 * or exceed `maxSize` are left out, listed as errors, and reported with `reject`.
 */
export default function FileUpload({ multiple = false, accept = "", maxSize = 0, disabled = false }: FileUploadProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const emit = defineEmits<{ reject: [messages: string[]] }>();
	const files = defineModel<File[]>("files", { default: [] });
	const root = useTemplateRef<HTMLDivElement>();
	const errors = ref<string[]>([]);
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
		if (ownTarget(event.target, self, "[data-file-upload-trigger], [data-file-upload-dropzone]", scope)) input()?.click();
	}

	function onChange(event: Event) {
		if (ownTarget(event.target, event.currentTarget, "[data-file-upload-input]", scope)) accept_(inputFiles(event.target));
	}

	function onDrop(event: DragEvent) {
		if (ownTarget(event.target, event.currentTarget, "[data-file-upload-dropzone]", scope)) {
			accept_(droppedFiles(event.dataTransfer));
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="file-upload"
			data-file-upload
			data-disabled={disabled ? "true" : undefined}
			onClick={(event) => onClick(event)}
			onChange={(event) => onChange(event)}
			onDrop={(event) => onDrop(event)}
		>
			{slots.default?.()}
			{errors.value.length > 0 ? (
				<div data-file-upload-error role="alert" class="space-y-1 text-sm text-destructive">
					{errors.value.map((message, index) => (
						<p key={index}>{message}</p>
					))}
				</div>
			) : null}
		</div>
	);
}
