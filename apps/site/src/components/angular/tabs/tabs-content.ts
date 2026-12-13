import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type TabsContext, TabsContextKey, TabsValueKey } from "./tabs";
import { tabId } from "./url";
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

export interface TabsContentProps {
  value: string;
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
  selector: "uf-tabs-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let tabs = this.tabs();
    @let active = this.active();
    <div
      role="tabpanel"
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : tabs.value ? tabId(tabs.value.idBase, 'panel', value) : undefined"
      [attr.aria-labelledby]="'aria-labelledby' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-labelledby'] : tabs.value ? tabId(tabs.value.idBase, 'trigger', value) : undefined"
      tabindex="0"
      data-tabs-content="true"
      [attr.data-value]="'data-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-value'] : value"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : active ? 'active' : 'inactive'"
      class="mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      [class]="[active ? null : 'hidden', this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class TabsContent implements OnInit {
  readonly value = input.required<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed(() => "");
  private readonly selected = computed(() =>
    untracked(
      () =>
        this.injector.get(TabsValueKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  private readonly alone = computed((): TabsContext | undefined => undefined);
  protected readonly tabs = computed(() =>
    untracked(
      () =>
        this.injector.get(TabsContextKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.alone),
    ),
  );
  protected readonly active = computed(() => this.selected().value === this.value());
  protected readonly tabId = tabId;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.selected();
    this.tabs();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=tabs-content.ts.map
