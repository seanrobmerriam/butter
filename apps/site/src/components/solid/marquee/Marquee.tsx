import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";
import "./Marquee.uf.tsx.css";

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
  children?: JSX.Element;
}

export default function Marquee(
  rawProps: MarqueeProps &
    MarqueeSlots &
    Omit<
      ComponentProps<"div">,
      "duration" | "direction" | "pauseOnHover" | "fade" | "gap" | "children" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    {
      duration: 30,
      direction: "left",
      pauseOnHover: true,
      fade: true,
      gap: 32,
    } satisfies Partial<MarqueeProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "duration",
    "direction",
    "pauseOnHover",
    "fade",
    "gap",
    "children",
    "class",
    "style",
  ]);

  return (
    <div
      class={
        props.class
          ? `marquee relative flex overflow-hidden ${props.class}`
          : "marquee relative flex overflow-hidden"
      }
      data-direction={props.direction}
      data-pause-on-hover={props.pauseOnHover ? "true" : undefined}
      data-fade={props.fade ? "true" : undefined}
      style={{
        ...{ "--marquee-duration": `${props.duration}s`, "--marquee-gap": `${props.gap}px` },
        ...props.style,
      }}
      data-uf-59a45173=""
      {...others}
    >
      <div class="track flex shrink-0 items-center" data-uf-59a45173="">
        <div class="group flex shrink-0 items-center" data-uf-59a45173="">
          {props.children}
        </div>
        <div class="group flex shrink-0 items-center" aria-hidden="true" data-uf-59a45173="">
          {props.children}
        </div>
      </div>
    </div>
  );
}
//# sourceMappingURL=Marquee.tsx.map
