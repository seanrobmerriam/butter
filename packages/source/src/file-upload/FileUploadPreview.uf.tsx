import { computed, inject } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Cancel01Icon, File01Icon } from "../icon/icons";
import { formatFileSize, previewItemClasses, previewRemoveClasses } from "./files";
import { FileUploadFilesKey } from "./FileUpload.uf.tsx";

// Lists the chosen files, each with its size and a remove button.
export default function FileUploadPreview() {
	const none = computed((): File[] => []);
	const files = inject(FileUploadFilesKey, none);
	return (
		<ul class="flex flex-col gap-2 empty:hidden" data-slot="file-upload-preview" aria-label="Chosen files">
			{files.value.map((file, index) => (
				<li key={`${file.name}-${file.size}-${index}`} class={previewItemClasses} data-slot="file-upload-item">
					<HugeIcon icon={File01Icon} class="text-muted-foreground" />
					<span class="flex-1 truncate">{file.name}</span>
					<span class="text-muted-foreground text-xs">{formatFileSize(file.size)}</span>
					<button
						type="button"
						class={previewRemoveClasses}
						aria-label={`Remove ${file.name}`}
						data-slot="file-upload-remove"
						data-index={index}
					>
						<HugeIcon icon={Cancel01Icon} />
					</button>
				</li>
			))}
		</ul>
	);
}
