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
import { droppedFiles, inputFiles, mergeFiles, setInputFiles, validateFiles } from "./files";

export interface FileUploadOptions {
	multiple: boolean;
	accept: string;
	maxSize: number;
	disabled: boolean;
}

export const FileUploadFilesKey: InjectionKey<ComputedRef<File[]>> = Symbol("butterui.file-upload.files");
export const FileUploadOptionsKey: InjectionKey<ComputedRef<FileUploadOptions | undefined>> = Symbol("butterui.file-upload.options");

export interface FileUploadProps {
	/** Allows several files. Each new pick or drop adds to the list. */
	multiple?: boolean;
	/** Accepted types: extensions (`.png`), wildcards (`image/*`) or exact types, comma-separated. */
	accept?: string;
	/** Maximum file size in bytes. */
	maxSize?: number;
	disabled?: boolean;
}

const scope = '[data-slot="file-upload"]';

/**
 * Picks files (`v-model:files`) from its FileUploadInput, opened by a FileUploadTrigger or a
 * click on the FileUploadDropzone, or dropped on the dropzone. With `multiple`, new files are
 * added to the list; otherwise a new file replaces the old one. Files that don't match `accept`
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
	const context = computed((): FileUploadOptions | undefined => ({ multiple, accept, maxSize, disabled }));
	provide(FileUploadOptionsKey, context);

	function input(): HTMLInputElement | null {
		const part = ownPart(root.value, '[data-slot="file-upload-input"]', scope);
		return part instanceof HTMLInputElement ? part : null;
	}

	function add(incoming: FileList | null) {
		if (disabled || !incoming) return;
		const { valid, rejected } = validateFiles(incoming, accept, maxSize);
		const next = mergeFiles(files.value, valid, multiple);
		files.value = next;
		errors.value = rejected.map((rejection) => rejection.message);
		setInputFiles(input(), next);
		if (rejected.length > 0) emit("reject", errors.value);
	}

	function remove(index: number) {
		const next = files.value.filter((_, i) => i !== index);
		files.value = next;
		errors.value = [];
		setInputFiles(input(), next);
	}

	function onClick(event: MouseEvent) {
		const self = event.currentTarget;
		const removeButton = ownTarget(event.target, self, '[data-slot="file-upload-remove"]', scope);
		if (removeButton) {
			remove(Number(removeButton.dataset["index"] ?? "-1"));
			return;
		}
		if (disabled || event.target === input()) return;
		const opener = '[data-slot="file-upload-trigger"], [data-slot="file-upload-dropzone"]';
		if (ownTarget(event.target, self, opener, scope)) input()?.click();
	}

	function onChange(event: Event) {
		if (ownTarget(event.target, event.currentTarget, '[data-slot="file-upload-input"]', scope)) add(inputFiles(event.target));
	}

	function onDrop(event: DragEvent) {
		if (ownTarget(event.target, event.currentTarget, '[data-slot="file-upload-dropzone"]', scope)) {
			add(droppedFiles(event.dataTransfer));
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="flex flex-col gap-3"
			data-slot="file-upload"
			data-multiple={multiple ? "true" : undefined}
			data-accept={accept || undefined}
			data-max-size={maxSize > 0 ? maxSize : undefined}
			data-disabled={disabled ? "true" : undefined}
			onClick={(event) => onClick(event)}
			onChange={(event) => onChange(event)}
			onDrop={(event) => onDrop(event)}
		>
			{slots.default?.()}
			{errors.value.length > 0 ? (
				<div data-slot="file-upload-error" role="alert" class="space-y-1 text-sm text-destructive-foreground">
					{errors.value.map((message, index) => (
						<p key={index}>{message}</p>
					))}
				</div>
			) : null}
		</div>
	);
}
