import { defineSlots, type Element } from "@uxfront/unframework";
import "./Marquee.css";

export interface MarqueeProps {
	/** Seconds for one full loop. Lower is faster. */
	duration?: number;
	direction?: "left" | "right";
	pauseOnHover?: boolean;
	/** Fade the edges out with a mask. */
	fade?: boolean;
	/** Gap between items in px. */
	gap?: number;
}

export default function Marquee({
	duration = 30,
	direction = "left",
	pauseOnHover = true,
	fade = true,
	gap = 32,
}: MarqueeProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="marquee relative flex overflow-hidden"
			data-direction={direction}
			data-pause-on-hover={pauseOnHover ? "true" : undefined}
			data-fade={fade ? "true" : undefined}
			style={{ "--marquee-duration": `${duration}s`, "--marquee-gap": `${gap}px` }}
		>
			<div class="track flex shrink-0 items-center">
				<div class="group flex shrink-0 items-center">{slots.default?.()}</div>
				{/* Duplicate for the seamless loop; hidden from assistive tech */}
				<div class="group flex shrink-0 items-center" aria-hidden="true">
					{slots.default?.()}
				</div>
			</div>
		</div>
	);
}
