import { computed, inject } from "@uxfront/unframework";
import { SheetDurationKey, SheetOpenKey } from "./Sheet.uf.tsx";

const overlayClasses =
	"fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-[opacity,display] transition-discrete motion-reduce:transition-none data-[state=closed]:hidden data-[state=closed]:opacity-0 data-[state=open]:starting:opacity-0";

export default function SheetOverlay() {
	const closed = computed(() => false);
	const open = inject(SheetOpenKey, closed);
	const standard = computed(() => 500);
	const duration = inject(SheetDurationKey, standard);
	return (
		<div
			class={overlayClasses}
			style={{ transitionDuration: `${duration.value}ms` }}
			data-sheet-overlay
			data-slot="sheet-overlay"
			data-state={open.value ? "open" : "closed"}
			aria-hidden="true"
		/>
	);
}
