import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { NavigationMenuActiveKey } from "./navigation-menu";
import { NavigationMenuItemIdKey } from "./navigation-menu-item";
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
  selector: "uf-navigation-menu-trigger",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let item = this.item();
    @let open = this.open();
    <button
      type="button"
      class="group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground"
      data-navigation-menu-trigger="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open ? 'open' : 'closed'"
      [attr.aria-expanded]="'aria-expanded' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-expanded'] : open ? 'true' : 'false'"
      [attr.aria-controls]="'aria-controls' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-controls'] : item + '-content'"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
      <svg
        class="size-3 transition-transform duration-200 group-data-[state=open]:rotate-180"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  `,
})
export default class NavigationMenuTrigger implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed((): string | null => null);
  private readonly active = computed(() =>
    untracked(
      () =>
        this.injector.get(NavigationMenuActiveKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  protected readonly item = computed(() =>
    untracked(
      () =>
        this.injector.get(NavigationMenuItemIdKey, null, { optional: true, skipSelf: true }) ?? "",
    ),
  );
  protected readonly open = computed(
    () => this.active().value !== null && this.active().value === this.item(),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.active();
    this.item();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=navigation-menu-trigger.ts.map
