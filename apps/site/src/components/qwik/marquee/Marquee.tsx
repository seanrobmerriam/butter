import {
  type CSSProperties,
  type ClassList,
  type JSXOutput,
  type PropsOf,
  type QRL,
  component$,
  useStyles$,
} from "@qwik.dev/core";
import styles from "./Marquee.uf.tsx.css?inline";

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

export interface MarqueeSlots {
  default$?: QRL<() => JSXOutput>;
}

export default component$<
  MarqueeProps &
    MarqueeSlots &
    Omit<
      PropsOf<"div">,
      "duration" | "direction" | "pauseOnHover" | "fade" | "gap" | "default$" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    duration = 30,
    direction = "left",
    pauseOnHover = true,
    fade = true,
    gap = 32,
    default$,
    class: className,
    style,
    ...attributes
  }) => {
    useStyles$(styles);

    return (
      <div
        class={["marquee relative flex overflow-hidden", className]}
        data-direction={direction}
        data-pause-on-hover={pauseOnHover ? "true" : undefined}
        data-fade={fade ? "true" : undefined}
        style={{ "--marquee-duration": `${duration}s`, "--marquee-gap": `${gap}px`, ...style }}
        data-uf-59a45173=""
        {...attributes}
      >
        <div class="track flex shrink-0 items-center" data-uf-59a45173="">
          <div class="group flex shrink-0 items-center" data-uf-59a45173="">
            {default$?.()}
          </div>
          <div class="group flex shrink-0 items-center" aria-hidden="true" data-uf-59a45173="">
            {default$?.()}
          </div>
        </div>
      </div>
    );
  },
);
//# sourceMappingURL=Marquee.tsx.map
