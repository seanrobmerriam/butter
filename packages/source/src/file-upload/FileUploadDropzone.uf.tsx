import { computed, defineSlots, inject, ref, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Upload01Icon } from "../icon/icons";
import { clickTarget } from "../lib/dom";
import { formatFileSize } from "./files";
import { FileUploadOptionsKey, type FileUploadOptions } from "./FileUpload.uf.tsx";

/**
 * A drop target that also opens the picker on click, Enter or Space; files dropped on it reach
 * the FileUpload. It acts as a button, so put a FileUploadTrigger beside it rather than inside.
 */
export default function FileUploadDropzone() {
	const slots = defineSlots<{ default?(): Element }>();
	const alone = computed((): FileUploadOptions | undefined => undefined);
	const options = inject(FileUploadOptionsKey, alone);
	const dragOver = ref(false);
	const disabled = computed(() => options.value?.disabled ?? false);
	const maxSize = computed(() => options.value?.maxSize ?? 0);
	return (
		<div
			role="button"
			tabindex={disabled.value ? -1 : 0}
			aria-disabled={disabled.value ? "true" : undefined}
			class="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-input px-6 py-8 text-center outline-none transition-[color,background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none hover:border-muted-foreground/50 hover:bg-muted/50 data-[drag-over=true]:border-primary data-[drag-over=true]:bg-primary/5 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent aria-disabled:hover:border-input"
			data-slot="file-upload-dropzone"
			data-drag-over={dragOver.value ? "true" : undefined}
			onDragover={(event) => {
				event.preventDefault();
				if (!disabled.value) dragOver.value = true;
			}}
			onDragleave={(event) => {
				// Moving onto the zone's own content fires dragleave on the zone too.
				const self = event.currentTarget;
				if (self instanceof Node && event.relatedTarget instanceof Node && self.contains(event.relatedTarget)) return;
				dragOver.value = false;
			}}
			onDrop={(event) => {
				event.preventDefault();
				dragOver.value = false;
			}}
			onKeydown={(event) => {
				if (["Enter", " "].includes(event.key)) event.preventDefault();
				if (["Enter", " "].includes(event.key)) clickTarget(event.currentTarget);
			}}
		>
			{slots.default?.() ?? (
				<>
					<HugeIcon icon={Upload01Icon} class="size-6 text-muted-foreground" />
					<div class="text-sm text-muted-foreground">
						<span class="font-medium text-foreground">Click to upload</span> or drag and drop
					</div>
					<p class="text-xs text-muted-foreground empty:hidden" data-slot="file-upload-hint">
						{maxSize.value > 0 ? `Up to ${formatFileSize(maxSize.value)} each` : ""}
					</p>
				</>
			)}
		</div>
	);
}
