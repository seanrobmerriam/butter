import { computed, inject } from "@uxfront/unframework";
import { SheetDurationKey, SheetOpenKey } from "./Sheet.uf.tsx";

export default function SheetOverlay() {
	const closed = computed(() => false);
	const open = inject(SheetOpenKey, closed);
	const standard = computed(() => 500);
	const duration = inject(SheetDurationKey, standard);
	return (
		<div
			class={[
				"fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm",
				"transition-[opacity,display] transition-discrete motion-reduce:transition-none",
				open.value ? "opacity-100 starting:opacity-0" : "hidden opacity-0",
			]}
			style={{ transitionDuration: `${duration.value}ms` }}
			data-sheet-overlay
			data-state={open.value ? "open" : "closed"}
			aria-hidden="true"
		/>
	);
}
