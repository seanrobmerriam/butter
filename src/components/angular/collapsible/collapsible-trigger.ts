import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { clickTarget } from "../lib/dom";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./collapsible";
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
  selector: "uf-collapsible-trigger",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let open = this.open();
    @let contentId = this.contentId();
    <span
      class="cursor-pointer"
      data-collapsible-trigger="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open.value ? 'open' : 'closed'"
      role="button"
      tabindex="0"
      [attr.aria-expanded]="'aria-expanded' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-expanded'] : open.value ? 'true' : 'false'"
      [attr.aria-controls]="'aria-controls' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-controls'] : contentId"
      (keydown)="onKeydown($event)"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </span>
  `,
})
export default class CollapsibleTrigger implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLSpanElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly closed = computed(() => false);
  protected readonly open = computed(() =>
    untracked(
      () =>
        this.injector.get(CollapsibleOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  protected readonly contentId = computed(() =>
    untracked(
      () =>
        this.injector.get(CollapsibleContentIdKey, null, { optional: true, skipSelf: true }) ??
        undefined,
    ),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
    this.contentId();
  }

  protected onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
    if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=collapsible-trigger.ts.map
