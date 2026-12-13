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

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-carousel-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let carousel = this.carousel();
    @let perView = this.perView();
    <div
      class="flex snap-mandatory overscroll-contain [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden"
      [class]="[carousel.value.vertical ? 'flex-col overflow-y-auto snap-y h-full' : 'overflow-x-auto snap-x', this.class()].join(' ')"
      [style]="{ gap: carousel.value.layout.spacing + 'px', '--carousel-slide': perView === 'auto'
        ? 'auto'
        : 'calc((100% - ' + (perView - 1) * carousel.value.layout.spacing + 'px) / ' + perView + ')', ...this.style() }"
      data-carousel-content="true"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class CarouselContent implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly initial = computed(() => emptyCarouselState());
  protected readonly carousel = computed(() =>
    untracked(
      () =>
        this.injector.get(CarouselStateKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.initial),
    ),
  );
  protected readonly perView = computed(() => this.carousel().value.layout.slidesPerView);

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.carousel();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=carousel-content.ts.map
