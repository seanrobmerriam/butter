import { computed, defineSlots, inject, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import { FileUploadOptionsKey, type FileUploadOptions } from "./FileUpload.uf.tsx";

export interface FileUploadTriggerProps {
	/** Button's variants (default: outline). */
	variant?: ButtonVariant;
	/** Button's sizes: xs, sm, default, lg or xl. */
	size?: ButtonSize;
}

// A button that opens the picker, styled like Button.
export default function FileUploadTrigger({ variant = "outline", size = "default" }: FileUploadTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const alone = computed((): FileUploadOptions | undefined => undefined);
	const options = inject(FileUploadOptionsKey, alone);
	return (
		<button
			type="button"
			disabled={options.value?.disabled ?? false}
			class={buttonClasses(variant, size)}
			data-slot="file-upload-trigger"
			data-variant={variant}
			data-size={size}
		>
			{slots.default?.() ?? "Choose file"}
		</button>
	);
}
