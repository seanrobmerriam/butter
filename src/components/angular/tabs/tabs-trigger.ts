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

export interface TabsTriggerProps {
  value: string;
  disabled?: boolean;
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
  selector: "uf-tabs-trigger",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let disabled = this.disabled();
    @let tabs = this.tabs();
    @let active = this.active();
    <button
      type="button"
      role="tab"
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : tabs.value ? tabId(tabs.value.idBase, 'trigger', value) : undefined"
      [attr.aria-controls]="'aria-controls' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-controls'] : tabs.value ? tabId(tabs.value.idBase, 'panel', value) : undefined"
      [attr.aria-selected]="'aria-selected' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-selected'] : active ? 'true' : 'false'"
      [attr.tabindex]="'tabindex' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['tabindex'] : active ? 0 : -1"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      data-tabs-trigger="true"
      [attr.data-value]="'data-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-value'] : value"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : active ? 'active' : 'inactive'"
      [attr.data-orientation]="'data-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-orientation'] : tabs.value?.orientation"
      class="relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground ring-offset-background transition-all hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
      [class]="[tabs.value?.orientation === 'vertical' ? 'w-full justify-start' : null, this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </button>
  `,
})
export default class TabsTrigger implements OnInit {
  readonly value = input.required<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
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
//# sourceMappingURL=tabs-trigger.ts.map
