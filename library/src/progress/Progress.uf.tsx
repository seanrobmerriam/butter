import { computed } from "@uxfront/unframework";

export interface ProgressProps {
	value?: number;
	max?: number;
}

export default function Progress({ value = 0, max = 100 }: ProgressProps) {
	const percentage = computed(() => Math.min(Math.max((value / max) * 100, 0), 100));
	return (
		<div
			class="relative h-1 w-full overflow-hidden rounded-full bg-secondary"
			role="progressbar"
			aria-valuenow={value}
			aria-valuemin="0"
			aria-valuemax={max}
		>
			<div
				class="h-full w-full flex-1 bg-primary transition-all"
				style={{ transform: `translateX(-${100 - percentage.value}%)` }}
			/>
		</div>
	);
}
