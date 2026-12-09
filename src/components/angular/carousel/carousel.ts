import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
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
import { isPlatformBrowser } from "@angular/common";
import {
  Component,
  ElementRef,
  InjectionToken,
  type OnDestroy,
  type OnInit,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  model,
  signal,
  untracked,
  viewChild,
} from "@angular/core";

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

const scope = "[data-carousel]";

export const CarouselStateKey = new InjectionToken<{ readonly value: CarouselState }>(
  "astroaccess.carousel.state",
);

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-carousel",
  imports: [ScopeAttributes, Fallthrough],
  providers: [{ provide: CarouselStateKey, useFactory: () => refObject(inject(Carousel).state) }],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let orientation = this.orientation();
    <div
      #root
      role="presentation"
      class="relative"
      data-carousel="true"
      [attr.data-orientation]="'data-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-orientation'] : orientation"
      (click)="onClick($event)"
      (mouseenter)="onMouseenter()"
      (mouseleave)="onMouseleave()"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div role="region" aria-roledescription="carousel" aria-label="Carousel" class="contents">
        <ng-content />
      </div>
    </div>
  `,
})
export default class Carousel implements OnInit, OnDestroy {
  readonly loop = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly autoplay = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly autoplayDelay = input<number, number | undefined>(4000, {
    transform: (value) => (value === undefined ? 4000 : value),
  });
  readonly pauseOnHover = input<boolean, boolean | undefined>(true, {
    transform: (value) => (value === undefined ? true : value),
  });
  readonly slidesPerView = input<number | "auto", number | "auto" | undefined>(1, {
    transform: (value) => (value === undefined ? 1 : value),
  });
  readonly spacing = input<number, number | undefined>(16, {
    transform: (value) => (value === undefined ? 16 : value),
  });
  readonly orientation = input<"horizontal" | "vertical", "horizontal" | "vertical" | undefined>(
    "horizontal",
    { transform: (value) => (value === undefined ? "horizontal" : value) },
  );
  readonly breakpoints = input<CarouselBreakpointEntry[], CarouselBreakpointEntry[] | undefined>(
    [],
    { transform: (value) => (value === undefined ? [] : value) },
  );
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly index = model<number>(0);
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly platformId = inject(PLATFORM_ID);
  private readonly onScroll = () => {
    this.index.set(Math.min(visibleIndex(this.content(), this.vertical()), this.last()));
  };
  private readonly onResize = () => {
    this.layout.set(
      currentLayout(
        { slidesPerView: this.slidesPerView(), spacing: this.spacing() },
        this.breakpoints(),
      ),
    );
    this.count.set(slides(this.content()).length);
  };
  private readonly count = signal(0);
  private readonly layout = linkedSignal<CarouselLayout>(() =>
    untracked(() => ({ slidesPerView: this.slidesPerView(), spacing: this.spacing() })),
  );
  private readonly paused = signal(false);
  private readonly timer = signal<ReturnType<typeof setInterval> | null>(null);
  private readonly vertical = computed(() => this.orientation() === "vertical");
  private readonly last = computed(() => lastIndex(this.count(), this.layout().slidesPerView));
  readonly state = computed((): CarouselState => ({
    index: this.index(),
    count: this.count(),
    canPrev: this.loop() || this.index() > 0,
    canNext: this.loop() || this.index() < this.last(),
    vertical: this.vertical(),
    layout: this.layout(),
  }));

  constructor() {
    afterNextRender(() => {
      this.onResize();
      this.content()?.addEventListener("scroll", this.onScroll, { passive: true });
      window.addEventListener("resize", this.onResize);
      if (this.index() > 0) scrollToSlide(this.content(), this.index(), this.vertical());
      if (this.autoplay()) {
        this.timer.set(
          setInterval(() => {
            if (!this.paused()) this.goTo(this.index() + 1);
          }, this.autoplayDelay()),
        );
      }
    });
  }

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.layout();
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener("resize", this.onResize);
      if (this.timer() !== null) clearInterval(this.timer());
    }
  }

  private content(): HTMLElement | null {
    return ownPart(this.root()?.nativeElement ?? null, "[data-carousel-content]", scope);
  }

  private goTo(next: number) {
    const target =
      next > this.last()
        ? this.loop()
          ? 0
          : this.last()
        : next < 0
          ? this.loop()
            ? this.last()
            : 0
          : next;
    this.index.set(target);
    scrollToSlide(this.content(), target, this.vertical());
  }

  protected onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-carousel-prev]", scope)) this.goTo(this.index() - 1);
    else if (ownTarget(target, self, "[data-carousel-next]", scope)) this.goTo(this.index() + 1);
    else {
      const jump = ownTarget(target, self, "[data-carousel-dot], [data-carousel-thumbnail]", scope)
        ?.dataset.index;
      if (jump !== undefined) this.goTo(Number(jump));
    }
  }

  protected onMouseenter() {
    this.paused.set(this.pauseOnHover());
  }

  protected onMouseleave() {
    this.paused.set(false);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=carousel.ts.map
