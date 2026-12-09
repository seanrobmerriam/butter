import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { ownPart, ownTarget } from "../lib/dom";
import {
  type CarouselBreakpointEntry,
  type CarouselLayout,
  currentLayout,
  lastIndex,
  scrollToSlide,
  slides,
  visibleIndex,
} from "./scroll";
import {
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
  createContext,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface CarouselState {
  index: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  vertical: boolean;
  layout: CarouselLayout;
}

export interface CarouselProps {
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  slidesPerView?: number | "auto";
  /** Gap between slides in px. */
  spacing?: number;
  orientation?: "horizontal" | "vertical";
  /** Responsive overrides by media query, applied in order: `[{ query: "(min-width: 768px)", options: { slidesPerView: 2 } }]`. */
  breakpoints?: CarouselBreakpointEntry[];
}

export interface CarouselModels {
  index?: number;
  onIndexChange?: (value: number) => void;
}

export interface CarouselSlots {
  children?: ReactNode;
}

export type CarouselAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "loop"
  | "autoplay"
  | "autoplayDelay"
  | "pauseOnHover"
  | "slidesPerView"
  | "spacing"
  | "orientation"
  | "breakpoints"
  | "index"
  | "onIndexChange"
  | "children"
>;

const scope = "[data-carousel]";

export const CarouselStateKey = createContext<{ readonly value: CarouselState } | undefined>(
  undefined,
);

export default function Carousel({
  loop = false,
  autoplay = false,
  autoplayDelay = 4000,
  pauseOnHover = true,
  slidesPerView = 1,
  spacing = 16,
  orientation = "horizontal",
  breakpoints = [],
  index: indexProp,
  onIndexChange,
  children,
  className,
  style,
  onClick: onClick_1,
  onMouseEnter,
  onMouseLeave,
  ref,
  ...attributes
}: CarouselProps & CarouselModels & CarouselSlots & CarouselAttributes) {
  const loopRef = useRef(loop);
  const slidesPerViewRef = useRef(slidesPerView);
  const spacingRef = useRef(spacing);
  const orientationRef = useRef(orientation);
  const breakpointsRef = useRef(breakpoints);
  useLayoutEffect(() => {
    loopRef.current = loop;
    slidesPerViewRef.current = slidesPerView;
    spacingRef.current = spacing;
    orientationRef.current = orientation;
    breakpointsRef.current = breakpoints;
  });

  const [localIndex, setLocalIndex] = useState<{ value: number }>({ value: 0 });
  const index = indexProp === undefined ? localIndex.value : indexProp;
  const indexRef = useRef(index);

  useLayoutEffect(() => {
    indexRef.current = index;
  });

  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const countRef = useRef(count);
  const [layout, setLayout] = useState<CarouselLayout>({ slidesPerView, spacing });
  const layoutRef = useRef(layout);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  const [timer, setTimer] = useState<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef(timer);
  const vertical = useMemo(() => orientation === "vertical", [orientation]);

  function currentVertical() {
    return orientationRef.current === "vertical";
  }

  const last = useMemo(() => lastIndex(count, layout.slidesPerView), [count, layout]);

  function currentLast() {
    return lastIndex(countRef.current, layoutRef.current.slidesPerView);
  }

  const state = useMemo(
    (): CarouselState => ({
      index: index,
      count: count,
      canPrev: loop || index > 0,
      canNext: loop || index < last,
      vertical: vertical,
      layout: layout,
    }),
    [index, count, loop, last, vertical, layout],
  );
  const carouselStateValue = refObject(state);

  function content(): HTMLElement | null {
    return ownPart(root.current, "[data-carousel-content]", scope);
  }

  function goTo(next: number) {
    const target =
      next > currentLast()
        ? loopRef.current
          ? 0
          : currentLast()
        : next < 0
          ? loopRef.current
            ? currentLast()
            : 0
          : next;
    indexRef.current = target;
    setLocalIndex({ value: indexRef.current });
    onIndexChange?.(indexRef.current);
    scrollToSlide(content(), target, currentVertical());
  }

  const [onScroll] = useState(() => () => {
    indexRef.current = Math.min(visibleIndex(content(), currentVertical()), currentLast());
    setLocalIndex({ value: indexRef.current });
    onIndexChange?.(indexRef.current);
  });

  const [onResize] = useState(() => () => {
    layoutRef.current = currentLayout(
      { slidesPerView: slidesPerViewRef.current, spacing: spacingRef.current },
      breakpointsRef.current,
    );
    setLayout(layoutRef.current);
    countRef.current = slides(content()).length;
    setCount(countRef.current);
  });

  const onMount = useEffectEvent(() => {
    onResize();
    content()?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    if (indexRef.current > 0) scrollToSlide(content(), indexRef.current, currentVertical());
    if (autoplay) {
      timerRef.current = setInterval(() => {
        if (!pausedRef.current) goTo(indexRef.current + 1);
      }, autoplayDelay);
      setTimer(timerRef.current);
    }
  });
  useEffect(() => {
    onMount();
  }, []);

  const onUnmount = useEffectEvent(() => {
    window.removeEventListener("resize", onResize);
    if (timerRef.current !== null) clearInterval(timerRef.current);
  });
  useEffect(() => () => onUnmount(), []);

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-carousel-prev]", scope)) goTo(indexRef.current - 1);
    else if (ownTarget(target, self, "[data-carousel-next]", scope)) goTo(indexRef.current + 1);
    else {
      const jump = ownTarget(target, self, "[data-carousel-dot], [data-carousel-thumbnail]", scope)
        ?.dataset.index;
      if (jump !== undefined) goTo(Number(jump));
    }
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <CarouselStateKey value={carouselStateValue}>
      <div
        ref={rootRef}
        role="presentation"
        className={cx("relative", className)}
        data-carousel="true"
        data-orientation={orientation}
        onClick={(event) => {
          onClick(event);
          onClick_1?.(event);
        }}
        onMouseEnter={(event) => {
          pausedRef.current = pauseOnHover;
          setPaused(pausedRef.current);
          onMouseEnter?.(event);
        }}
        onMouseLeave={(event) => {
          pausedRef.current = false;
          setPaused(pausedRef.current);
          onMouseLeave?.(event);
        }}
        style={style}
        {...attributes}
      >
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Carousel"
          className="contents"
        >
          {children}
        </div>
      </div>
    </CarouselStateKey>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=Carousel.tsx.map
