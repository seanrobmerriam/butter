import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { ArrowLeft01Icon } from "../icon/icons";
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
  selector: "uf-carousel-previous",
  imports: [HugeIcon, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let carousel = this.carousel();
    <button
      type="button"
      class="absolute left-2 top-1/2 -translate-y-1/2 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 transition-colors"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : !carousel.value.canPrev ? '' : null"
      data-carousel-prev="true"
      aria-label="Previous slide"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content>
        <uf-huge-icon [icon]="ArrowLeft01Icon" [class]="'size-4'" />
      </ng-content>
    </button>
  `,
})
export default class CarouselPrevious implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed(() => emptyCarouselState());
  protected readonly carousel = computed(() =>
    untracked(
      () =>
        this.injector.get(CarouselStateKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  protected readonly ArrowLeft01Icon = ArrowLeft01Icon;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.carousel();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=carousel-previous.ts.map
