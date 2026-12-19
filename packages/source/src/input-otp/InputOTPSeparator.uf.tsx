import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { MinusSignIcon } from "../icon/icons";

// A dash between groups of slots, or the content you pass.
export default function InputOTPSeparator() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="flex items-center justify-center text-muted-foreground"
			role="separator"
			aria-orientation="vertical"
			data-slot="input-otp-separator"
		>
			{slots.default?.() ?? <HugeIcon icon={MinusSignIcon} class="size-4" />}
		</div>
	);
}
