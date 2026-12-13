import { cx } from "../_unframework/cx";
import type { CSSProperties, ComponentPropsWithRef, ReactNode } from "react";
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
  children?: ReactNode;
}

export type MarqueeAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "duration" | "direction" | "pauseOnHover" | "fade" | "gap" | "children"
>;

export default function Marquee({
  duration = 30,
  direction = "left",
  pauseOnHover = true,
  fade = true,
  gap = 32,
  children,
  className,
  style,
  ...attributes
}: MarqueeProps & MarqueeSlots & MarqueeAttributes) {
  return (
    <div
      className={cx("marquee relative flex overflow-hidden", className)}
      data-direction={direction}
      data-pause-on-hover={pauseOnHover ? "true" : undefined}
      data-fade={fade ? "true" : undefined}
      style={
        {
          "--marquee-duration": `${duration}s`,
          "--marquee-gap": `${gap}px`,
          ...style,
        } as CSSProperties
      }
      data-uf-59a45173=""
      {...attributes}
    >
      <div className="track flex shrink-0 items-center" data-uf-59a45173="">
        <div className="group flex shrink-0 items-center" data-uf-59a45173="">
          {children}
        </div>
        <div className="group flex shrink-0 items-center" aria-hidden="true" data-uf-59a45173="">
          {children}
        </div>
      </div>
    </div>
  );
}
//# sourceMappingURL=Marquee.tsx.map
