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

export interface CarouselThumbnailProps {
  /** The slide it shows, from 0. */
  index: number;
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
  selector: "uf-carousel-thumbnail",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let index = this.index();
    @let active = this.active();
    <button
      type="button"
      class="overflow-hidden rounded-md border-2 border-transparent transition-colors hover:border-muted-foreground/50 data-[active]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      data-carousel-thumbnail="true"
      [attr.data-index]="'data-index' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-index'] : index"
      [attr.data-active]="'data-active' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-active'] : active ? 'true' : undefined"
      [attr.aria-label]="'aria-label' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-label'] : 'Go to slide ' + (index + 1)"
      [attr.aria-current]="'aria-current' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-current'] : active ? 'true' : undefined"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </button>
  `,
})
export default class CarouselThumbnail implements OnInit {
  readonly index = input.required<number>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed(() => emptyCarouselState());
  private readonly carousel = computed(() =>
    untracked(
      () =>
        this.injector.get(CarouselStateKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  protected readonly active = computed(() => this.carousel().value.index === this.index());

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.carousel();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=carousel-thumbnail.ts.map
