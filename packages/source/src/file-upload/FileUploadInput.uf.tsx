import { computed, inject } from "@uxfront/unframework";
import { FileUploadOptionsKey, type FileUploadOptions } from "./FileUpload.uf.tsx";

export interface FileUploadInputProps {
	name?: string;
}

// The native picker, hidden; `multiple`, `accept` and `disabled` come from the FileUpload.
export default function FileUploadInput({ name }: FileUploadInputProps) {
	const alone = computed((): FileUploadOptions | undefined => undefined);
	const options = inject(FileUploadOptionsKey, alone);
	return (
		<input
			type="file"
			name={name}
			multiple={options.value?.multiple ?? false}
			accept={options.value?.accept || undefined}
			disabled={options.value?.disabled ?? false}
			class="sr-only"
			tabindex="-1"
			aria-hidden="true"
			data-slot="file-upload-input"
		/>
	);
}
