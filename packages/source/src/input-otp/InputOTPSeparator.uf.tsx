import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { CircleIcon } from "../icon/icons";

export default function InputOTPSeparator() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="flex items-center justify-center text-muted-foreground"
			role="separator"
			aria-orientation="vertical"
			data-otp-separator
		>
			{slots.default?.() ?? <HugeIcon icon={CircleIcon} class="size-4" />}
		</div>
	);
}
