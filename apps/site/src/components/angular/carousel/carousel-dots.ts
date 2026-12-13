import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { CarouselStateKey } from "./carousel";
import { emptyCarouselState } from "./scroll";
import {
  Component,
  ElementRef,
  Injector,
  type OnInit,
  computed,
  inject,
  input,
  untracked,
  viewChild,
} from "@angular/core";

export interface CarouselDotsProps {
  /** How many dots; defaults to the number of slides. */
  count?: number;
}

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-carousel-dots",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let carousel = this.carousel();
    @let dots = this.dots();
    <div
      class="flex items-center justify-center gap-1.5 mt-4"
      data-carousel-dots="true"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @for (index of dots; track index) {
        <button
          type="button"
          class="size-2 rounded-full bg-muted transition-colors data-[active]:bg-primary"
          data-carousel-dot="true"
          [attr.data-index]="index"
          [attr.data-active]="carousel.value.index === index ? 'true' : undefined"
          [attr.aria-label]="'Go to slide ' + (index + 1)"
          [attr.aria-current]="carousel.value.index === index ? 'true' : undefined"
        ></button>
      }
    </div>
  `,
})
export default class CarouselDots implements OnInit {
  readonly count = input<number>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed(() => emptyCarouselState());
  protected readonly carousel = computed(() =>
    untracked(
      () =>
        this.injector.get(CarouselStateKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  protected readonly dots = computed(() =>
    Array.from({ length: this.count() ?? this.carousel().value.count }, (_, index) => index),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.carousel();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=carousel-dots.ts.map
