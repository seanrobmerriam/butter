import { onUnmounted, ref } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../button/styles";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Copy01Icon, Tick02Icon } from "../icon/icons";
import { copyText } from "../lib/clipboard";

export interface CopyButtonProps {
	/** What it copies. */
	text: string;
	/** The button's accessible name. */
	label?: string;
	/** The name for the two seconds after copying. */
	copiedLabel?: string;
	/** Button's variants (default: ghost). */
	variant?: ButtonVariant;
	/** Button's sizes (default: xs). */
	size?: ButtonSize;
}

/** An icon button that copies text to the clipboard, and shows a check once it has. */
export default function CopyButton({
	text,
	label = "Copy",
	copiedLabel = "Copied",
	variant = "ghost",
	size = "xs",
}: CopyButtonProps) {
	const copied = ref(false);
	const timer = ref<ReturnType<typeof setTimeout> | null>(null);

	async function copy() {
		if (!(await copyText(text))) return;
		copied.value = true;
		clearTimeout(timer.value ?? undefined);
		timer.value = setTimeout(() => {
			copied.value = false;
		}, 2000);
	}
	onUnmounted(() => clearTimeout(timer.value ?? undefined));

	return (
		<button
			type="button"
			class={["group/copy-button", buttonClasses(variant, size, true)]}
			data-slot="copy-button"
			data-variant={variant}
			data-size={size}
			data-text={text}
			data-label={label}
			data-copied-label={copiedLabel}
			data-copied={copied.value ? "true" : "false"}
			aria-label={copied.value ? copiedLabel : label}
			title={label}
			onClick={() => copy()}
		>
			<HugeIcon icon={Copy01Icon} class="group-data-[copied=true]/copy-button:hidden" />
			<HugeIcon icon={Tick02Icon} class="hidden group-data-[copied=true]/copy-button:block" />
		</button>
	);
}
