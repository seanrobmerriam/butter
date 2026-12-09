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
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type ReadonlySignal,
  type Signal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useConstant,
  useContextProvider,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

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
  onIndexChange$?: QRL<(index: number) => void>;
}

const scope = "[data-carousel]";

export const CarouselStateKey = createContextId<ReadonlySignal<CarouselState>>(
  "astroaccess.carousel.state",
);

export default component$<
  CarouselProps &
    CarouselModels &
    Omit<
      PropsOf<"div">,
      | "loop"
      | "autoplay"
      | "autoplayDelay"
      | "pauseOnHover"
      | "slidesPerView"
      | "spacing"
      | "orientation"
      | "breakpoints"
      | "index"
      | "onIndexChange$"
      | "class"
      | "style"
      | "ref"
    > & { class?: ClassList; style?: CSSProperties; ref?: Signal<Element | undefined> }
>(
  ({
    loop = false,
    autoplay = false,
    autoplayDelay = 4000,
    pauseOnHover = true,
    slidesPerView = 1,
    spacing = 16,
    orientation = "horizontal",
    breakpoints = [],
    index: indexProp,
    onIndexChange$,
    class: className,
    style,
    onClick$,
    onMouseEnter$,
    onMouseLeave$,
    ref,
    ...attributes
  }) => {
    const indexLocal = useSignal<number>(0);
    const index = useComputed$(() => (indexProp === undefined ? indexLocal.value : indexProp));

    const setIndex = $(async (next: number) => {
      if (indexProp === undefined) indexLocal.value = next;
      await onIndexChange$?.(next);
    });

    const root = useSignal<HTMLDivElement>();
    const count = useSignal(0);
    const layout = useSignal<CarouselLayout>({ slidesPerView, spacing });
    const paused = useSignal(false);
    const timer = useSignal<ReturnType<typeof setInterval> | null>(null);
    const vertical = useComputed$(() => orientation === "vertical");
    const last = useComputed$(() => lastIndex(count.value, layout.value.slidesPerView));
    const state = useComputed$((): CarouselState => ({
      index: index.value,
      count: count.value,
      canPrev: loop || index.value > 0,
      canNext: loop || index.value < last.value,
      vertical: vertical.value,
      layout: layout.value,
    }));

    useContextProvider(CarouselStateKey, state);

    const content = $((): HTMLElement | null => {
      return ownPart(root.value ?? null, "[data-carousel-content]", scope);
    });

    const goTo = $(async (next: number) => {
      const target =
        next > last.value ? (loop ? 0 : last.value) : next < 0 ? (loop ? last.value : 0) : next;
      await setIndex(target);
      scrollToSlide(await content(), target, vertical.value);
    });

    const onScroll = useConstant(() =>
      $(async () => {
        await setIndex(Math.min(visibleIndex(await content(), vertical.value), last.value));
      }),
    );

    const onResize = useConstant(() =>
      $(async () => {
        layout.value = currentLayout({ slidesPerView, spacing }, breakpoints);
        count.value = slides(await content()).length;
      }),
    );

    useVisibleTask$(
      () => {
        function content(): HTMLElement | null {
          return ownPart(root.value ?? null, "[data-carousel-content]", scope);
        }

        {
          function content(): HTMLElement | null {
            return ownPart(root.value ?? null, "[data-carousel-content]", scope);
          }

          layout.value = currentLayout({ slidesPerView, spacing }, breakpoints);
          count.value = slides(content()).length;
        }
        content()?.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
        if (index.value > 0) scrollToSlide(content(), index.value, vertical.value);
        if (autoplay) {
          timer.value = setInterval(async () => {
            if (!paused.value) await goTo(index.value + 1);
          }, autoplayDelay);
        }
      },
      { strategy: "document-ready" },
    );

    const onClick = $(async (event: MouseEvent, element: Element) => {
      const target = event.target;
      const self = element;
      if (ownTarget(target, self, "[data-carousel-prev]", scope)) await goTo(index.value - 1);
      else if (ownTarget(target, self, "[data-carousel-next]", scope)) await goTo(index.value + 1);
      else {
        const jump = ownTarget(
          target,
          self,
          "[data-carousel-dot], [data-carousel-thumbnail]",
          scope,
        )?.dataset.index;
        if (jump !== undefined) await goTo(Number(jump));
      }
    });

    useVisibleTask$(
      ({ cleanup }) => {
        cleanup(() => {
          window.removeEventListener("resize", onResize);
          if (timer.value !== null) clearInterval(timer.value);
        });
      },
      { strategy: "document-ready" },
    );

    return (
      <div
        ref={(element) => {
          root.value = element;
          if (ref) ref.value = element;
        }}
        role="presentation"
        class={["relative", className]}
        data-carousel="true"
        data-orientation={orientation}
        onClick$={[$((event: PointerEvent, element: Element) => onClick(event, element)), onClick$]}
        onMouseEnter$={[$(() => (paused.value = pauseOnHover)), onMouseEnter$]}
        onMouseLeave$={[$(() => (paused.value = false)), onMouseLeave$]}
        style={style}
        {...attributes}
      >
        <div role="region" aria-roledescription="carousel" aria-label="Carousel" class="contents">
          <Slot />
        </div>
      </div>
    );
  },
);
//# sourceMappingURL=Carousel.tsx.map
