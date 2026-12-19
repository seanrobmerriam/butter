import { defineSlots, type Element } from "@uxfront/unframework";
import "./Marquee.css";

export interface MarqueeProps {
	/** Seconds for one full loop. Lower is faster. */
	duration?: number;
	direction?: "left" | "right";
	/** Pauses while the pointer is over it or focus is inside it. */
	pauseOnHover?: boolean;
	/** Stops the motion, for example from your own pause button. */
	paused?: boolean;
	/** Fade the edges out with a mask. */
	fade?: boolean;
	/** Gap between items in px. */
	gap?: number;
}

/**
 * Scrolls its content horizontally in a continuous loop. The content is rendered twice for a
 * seamless loop; the copy is hidden from assistive tech and can't take focus. With reduced motion,
 * it stands still and wraps its items instead.
 */
export default function Marquee({
	duration = 30,
	direction = "left",
	pauseOnHover = true,
	paused = false,
	fade = true,
	gap = 32,
}: MarqueeProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="marquee relative flex overflow-hidden"
			data-slot="marquee"
			data-direction={direction}
			data-pause-on-hover={pauseOnHover ? "true" : undefined}
			data-paused={paused ? "true" : undefined}
			data-fade={fade ? "true" : undefined}
			style={{ "--marquee-duration": `${duration}s`, "--marquee-gap": `${gap}px` }}
		>
			<div class="marquee-track flex shrink-0 items-center">
				<div class="marquee-content flex shrink-0 items-center">{slots.default?.()}</div>
				<div class="marquee-content marquee-copy flex shrink-0 items-center" aria-hidden="true" inert>
					{slots.default?.()}
				</div>
			</div>
		</div>
	);
}
