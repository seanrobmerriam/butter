import { computed } from "@uxfront/unframework";

export type RatingSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface RatingProps {
	/** Rating value; fractions render partially filled stars (e.g. 4.5). */
	value: number;
	max?: number;
	/** Custom accessible label. Defaults to "Rated {value} out of {max}". */
	label?: string;
	size?: RatingSize;
}

const sizeStyles: Record<RatingSize, string> = {
	xs: "[&_svg]:size-3",
	sm: "[&_svg]:size-3.5",
	default: "[&_svg]:size-4",
	lg: "[&_svg]:size-5",
	xl: "[&_svg]:size-6",
};

const starPath =
	"M12 2l2.917 6.256 6.855.834-5.056 4.702 1.325 6.774L12 17.207l-6.041 3.359 1.325-6.774-5.056-4.702 6.855-.834L12 2z";

/** A read-only star rating. A partial star fills from the start side, so right to left in RTL pages. */
export default function Rating({ value, max = 5, label, size = "default" }: RatingProps) {
	const clamped = computed(() => Math.max(0, Math.min(value, max)));
	// Per-star fill fraction: 1 = full, 0 = empty, in between = partial
	const stars = computed(() =>
		Array.from({ length: max }, (_, index) => ({ index, fill: Math.max(0, Math.min(1, clamped.value - index)) })),
	);

	return (
		<div
			class={["inline-flex items-center gap-0.5", sizeStyles[size]]}
			role="img"
			aria-label={label ?? `Rated ${clamped.value} out of ${max}`}
			data-slot="rating"
			data-size={size}
		>
			{stars.value.map((star) => (
				<span key={star.index} class="relative shrink-0">
					<svg class="text-muted-foreground/40" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
						<path d={starPath} />
					</svg>
					{star.fill > 0 ? (
						<span class="absolute inset-0 overflow-hidden" style={{ width: `${star.fill * 100}%` }}>
							<svg class="text-primary" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
								<path d={starPath} />
							</svg>
						</span>
					) : null}
				</span>
			))}
		</div>
	);
}
