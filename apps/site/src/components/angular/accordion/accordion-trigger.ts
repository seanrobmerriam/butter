import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { ArrowDown01Icon } from "../icon/icons";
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
  selector: "uf-accordion-trigger",
  imports: [HugeIcon, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    @let item = this.item();
    <button
      type="button"
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : item?.triggerId"
      [attr.aria-controls]="'aria-controls' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-controls'] : item?.contentId"
      [attr.aria-expanded]="'aria-expanded' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-expanded'] : isOpen.value ? 'true' : 'false'"
      data-accordion-trigger="true"
      [attr.data-value]="'data-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-value'] : item?.value"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen.value ? 'open' : 'closed'"
      class="flex w-full flex-1 cursor-pointer items-center justify-between py-4 font-medium transition-all hover:underline [&amp;[data-state=open]>svg]:rotate-180"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
      <uf-huge-icon
        [icon]="ArrowDown01Icon"
        [size]="16"
        [class]="'shrink-0 transition-transform duration-200'"
      />
    </button>
  `,
})
export default class AccordionTrigger implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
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
  protected readonly ArrowDown01Icon = ArrowDown01Icon;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.isOpen();
    this.item();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=accordion-trigger.ts.map
