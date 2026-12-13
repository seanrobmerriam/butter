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
