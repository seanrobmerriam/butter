export interface FileRejection {
	file: File;
	reason: "accept" | "maxSize";
	message: string;
}

/** Whether a file matches an `accept` list: extensions (`.png`), wildcards (`image/*`) or exact types. */
export function matchesAccept(file: File, accept: string): boolean {
	if (!accept) return true;
	return accept.split(",").some((token) => {
		const rule = token.trim().toLowerCase();
		if (!rule) return false;
		if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
		if (rule.endsWith("/*")) return file.type.toLowerCase().startsWith(rule.slice(0, -1));
		return file.type.toLowerCase() === rule;
	});
}

export function formatFileSize(bytes: number): string {
	if (bytes === 0) return "0 B";
	const k = 1024;
	const sizes = ["B", "KB", "MB", "GB"];
	const i = Math.min(sizes.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

/**
 * Splits incoming files into those that pass `accept` and `maxSize` (drag and drop bypasses the
 * picker's filter, so both are checked here) and the rejected ones, with a message each.
 */
export function validateFiles(
	incoming: FileList | File[] | null | undefined,
	accept: string,
	maxSize: number,
): { valid: File[]; rejected: FileRejection[] } {
	const valid: File[] = [];
	const rejected: FileRejection[] = [];
	for (const file of Array.from(incoming ?? [])) {
		if (!matchesAccept(file, accept)) {
			rejected.push({ file, reason: "accept", message: `${file.name} is not an accepted file type.` });
		} else if (maxSize > 0 && file.size > maxSize) {
			rejected.push({ file, reason: "maxSize", message: `${file.name} exceeds the ${formatFileSize(maxSize)} limit.` });
		} else {
			valid.push(file);
		}
	}
	return { valid, rejected };
}

/** A file's identity, for leaving out a file picked twice. */
function fileKey(file: File): string {
	return `${file.name}:${file.size}:${file.lastModified}`;
}

/**
 * The files after a new pick or drop: added to the list (skipping ones already there) when
 * `multiple`, otherwise the first new file alone.
 */
export function mergeFiles(current: File[], incoming: File[], multiple: boolean): File[] {
	if (!multiple) return incoming.slice(0, 1);
	const seen = new Set(current.map(fileKey));
	return [...current, ...incoming.filter((file) => !seen.has(fileKey(file)))];
}

/** Classes of a FileUploadPreview row and its remove button, shared with the Astro script. */
export const previewItemClasses =
	"flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm [&_svg]:size-4 [&_svg]:shrink-0";
export const previewRemoveClasses =
	"inline-flex size-6 items-center justify-center rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 cursor-pointer";

/** Puts files into a file input, so a form submits what the upload shows. */
export function setInputFiles(input: HTMLInputElement | null, files: File[]): void {
	if (!input) return;
	const transfer = new DataTransfer();
	files.forEach((file) => transfer.items.add(file));
	input.files = transfer.files;
	if (files.length === 0) input.value = "";
}

/** The files a change event's input or a drop carries. */
export function inputFiles(target: EventTarget | null): FileList | null {
	return target instanceof HTMLInputElement && target.type === "file" ? target.files : null;
}

export function droppedFiles(data: DataTransfer | null): FileList | null {
	return data?.files ?? null;
}
