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
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  mergeProps,
  onCleanup,
  onMount,
  splitProps,
  untrack,
} from "solid-js";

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
  children?: JSX.Element;
}

export const CarouselStateKey = createContext<{ readonly value: CarouselState }>();

const scope = "[data-carousel]";

export default function Carousel(
  rawProps: CarouselProps &
    CarouselModels &
    CarouselSlots &
    Omit<
      ComponentProps<"div">,
      | "loop"
      | "autoplay"
      | "autoplayDelay"
      | "pauseOnHover"
      | "slidesPerView"
      | "spacing"
      | "orientation"
      | "breakpoints"
      | "children"
      | "index"
      | "style"
      | "onClick"
      | "onMouseEnter"
      | "onMouseLeave"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
      onMouseEnter?: Extract<ComponentProps<"div">["onMouseEnter"], (event: never) => void>;
      onMouseLeave?: Extract<ComponentProps<"div">["onMouseLeave"], (event: never) => void>;
    },
) {
  const defaults: Required<
    Pick<
      CarouselProps,
      | "loop"
      | "autoplay"
      | "autoplayDelay"
      | "pauseOnHover"
      | "slidesPerView"
      | "spacing"
      | "orientation"
      | "breakpoints"
    >
  > = {
    loop: false,
    autoplay: false,
    autoplayDelay: 4000,
    pauseOnHover: true,
    slidesPerView: 1,
    spacing: 16,
    orientation: "horizontal",
    breakpoints: [],
  };
  const props = mergeProps(defaults, rawProps);
  const [, others] = splitProps(props, [
    "loop",
    "autoplay",
    "autoplayDelay",
    "pauseOnHover",
    "slidesPerView",
    "spacing",
    "orientation",
    "breakpoints",
    "children",
    "index",
    "onIndexChange",
    "class",
    "onClick",
    "onMouseEnter",
    "onMouseLeave",
  ]);

  const [localIndex, setLocalIndex] = createSignal<number>(0);
  const index = () => (props.index === undefined ? localIndex() : props.index);

  function setIndex(next: number) {
    setLocalIndex(next);
    props.onIndexChange?.(next);
  }

  let root: HTMLDivElement | null = null;
  const [count, setCount] = createSignal(0);
  const [layout, setLayout] = createSignal<CarouselLayout>(
    untrack(() => ({ slidesPerView: props.slidesPerView, spacing: props.spacing })),
  );
  const [paused, setPaused] = createSignal(false);
  const [timer, setTimer] = createSignal<ReturnType<typeof setInterval> | null>(null);
  const vertical = createMemo(() => props.orientation === "vertical");
  const last = createMemo(() => lastIndex(count(), layout().slidesPerView));
  const state = createMemo((): CarouselState => ({
    index: index(),
    count: count(),
    canPrev: props.loop || index() > 0,
    canNext: props.loop || index() < last(),
    vertical: vertical(),
    layout: layout(),
  }));

  function content(): HTMLElement | null {
    return ownPart(root, "[data-carousel-content]", scope);
  }

  function goTo(next: number) {
    const target =
      next > last() ? (props.loop ? 0 : last()) : next < 0 ? (props.loop ? last() : 0) : next;
    setIndex(target);
    scrollToSlide(content(), target, vertical());
  }

  function onScroll() {
    setIndex(Math.min(visibleIndex(content(), vertical()), last()));
  }

  function onResize() {
    setLayout(
      currentLayout(
        { slidesPerView: props.slidesPerView, spacing: props.spacing },
        props.breakpoints,
      ),
    );
    setCount(slides(content()).length);
  }

  onMount(() => {
    onResize();
    content()?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    if (index() > 0) scrollToSlide(content(), index(), vertical());
    if (props.autoplay) {
      setTimer(
        setInterval(() => {
          if (!paused()) goTo(index() + 1);
        }, props.autoplayDelay),
      );
    }
  });

  onMount(() =>
    onCleanup(() => {
      window.removeEventListener("resize", onResize);
      if (timer() !== null) clearInterval(timer());
    }),
  );

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-carousel-prev]", scope)) goTo(index() - 1);
    else if (ownTarget(target, self, "[data-carousel-next]", scope)) goTo(index() + 1);
    else {
      const jump = ownTarget(target, self, "[data-carousel-dot], [data-carousel-thumbnail]", scope)
        ?.dataset.index;
      if (jump !== undefined) goTo(Number(jump));
    }
  }

  return (
    <CarouselStateKey.Provider
      value={{
        get value() {
          return state();
        },
      }}
    >
      <div
        ref={(element) => {
          root = element;
          onCleanup(() => {
            root = null;
          });
        }}
        role="presentation"
        class={props.class ? `relative ${props.class}` : "relative"}
        data-carousel="true"
        data-orientation={props.orientation}
        onClick={(event) => {
          onClick(event);
          props.onClick?.(event);
        }}
        onMouseEnter={(event) => {
          setPaused(props.pauseOnHover);
          props.onMouseEnter?.(event);
        }}
        onMouseLeave={(event) => {
          setPaused(false);
          props.onMouseLeave?.(event);
        }}
        {...others}
      >
        <div role="region" aria-roledescription="carousel" aria-label="Carousel" class="contents">
          {props.children}
        </div>
      </div>
    </CarouselStateKey.Provider>
  );
}
//# sourceMappingURL=Carousel.tsx.map
