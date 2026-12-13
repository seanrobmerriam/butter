import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { AccordionItemInfoKey, AccordionItemOpenKey } from "./accordion-item";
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
  selector: "uf-accordion-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    @let item = this.item();
    <div
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : item?.contentId"
      role="region"
      [attr.aria-labelledby]="'aria-labelledby' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-labelledby'] : item?.triggerId"
      data-accordion-content="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen.value ? 'open' : 'closed'"
      [attr.inert]="'inert' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['inert'] : !isOpen.value ? '' : null"
      class="grid text-sm transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none"
      [class]="[isOpen.value ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]', this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div class="overflow-hidden">
        <div class="pb-4 pt-0">
          <ng-content />
        </div>
      </div>
    </div>
  `,
})
export default class AccordionContent implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly closed = computed(() => false);
  protected readonly isOpen = computed(() =>
    untracked(
      () =>
        this.injector.get(AccordionItemOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  protected readonly item = computed(() =>
    untracked(
      () =>
        this.injector.get(AccordionItemInfoKey, null, { optional: true, skipSelf: true }) ??
        undefined,
    ),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.isOpen();
    this.item();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=accordion-content.ts.map
