import { defineSlots, ref, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Upload01Icon } from "../icon/icons";
import { clickTarget } from "../lib/dom";

// Opens the picker on click, Enter or Space; files dropped on it reach the FileUpload.
export default function FileUploadDropzone() {
	const slots = defineSlots<{ default?(): Element }>();
	const dragOver = ref(false);
	return (
		<div
			role="button"
			tabindex="0"
			class="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-muted-foreground/25 px-6 py-8 text-center transition-colors hover:border-muted-foreground/50 hover:bg-muted/50 data-[drag-over=true]:border-primary data-[drag-over=true]:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
			data-file-upload-dropzone
			data-drag-over={dragOver.value ? "true" : undefined}
			onDragover={(event) => {
				event.preventDefault();
				dragOver.value = true;
			}}
			onDragleave={() => (dragOver.value = false)}
			onDrop={(event) => {
				event.preventDefault();
				dragOver.value = false;
			}}
			onKeydown={(event) => {
				if (event.key === "Enter" || event.key === " ") event.preventDefault();
				if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
			}}
		>
			{slots.default?.() ?? (
				<>
					<HugeIcon icon={Upload01Icon} class="size-6 text-muted-foreground" />
					<div class="text-sm text-muted-foreground">
						<span class="font-medium text-foreground">Click to upload</span> or drag and drop
					</div>
					<p class="text-xs text-muted-foreground">SVG, PNG, JPG or GIF</p>
				</>
			)}
		</div>
	);
}
