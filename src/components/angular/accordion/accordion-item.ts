import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { AccordionOpenKey } from "./accordion";
import {
  Component,
  ElementRef,
  InjectionToken,
  Injector,
  type OnInit,
  computed,
  inject,
  input,
  untracked,
  viewChild,
} from "@angular/core";

export interface AccordionItemProps {
  value: string;
}

export interface AccordionItemInfo {
  value: string;
  triggerId: string;
  contentId: string;
}

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const AccordionItemOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.accordion-item.open",
);

export const AccordionItemInfoKey = new InjectionToken<AccordionItemInfo>(
  "astroaccess.accordion-item.info",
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
  selector: "uf-accordion-item",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: AccordionItemOpenKey, useFactory: () => refObject(inject(AccordionItem).isOpen) },
    {
      provide: AccordionItemInfoKey,
      useFactory: () => {
        const accordionItem = inject(AccordionItem);
        return {
          value: accordionItem.value(),
          triggerId: `${accordionItem.id}-trigger`,
          contentId: `${accordionItem.id}-content`,
        };
      },
    },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let isOpen = this.isOpen();
    <div
      class="border-b"
      data-accordion-item="true"
      [attr.data-value]="'data-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-value'] : value"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen ? 'open' : 'closed'"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class AccordionItem implements OnInit {
  readonly value = input.required<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed((): string[] => []);
  private readonly open = computed(() =>
    untracked(
      () =>
        this.injector.get(AccordionOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  readonly id = `uf-id-accordion-item-${inject(idCounter).next++}`;
  readonly isOpen = computed(() => this.open().value.includes(this.value()));

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=accordion-item.ts.map
