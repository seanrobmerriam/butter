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

export type NavigationMenuContentAlign = "start" | "center" | "end";

export interface NavigationMenuContentProps {
  align?: NavigationMenuContentAlign;
}

const alignClasses: Record<NavigationMenuContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-navigation-menu-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let align = this.align();
    @let item = this.item();
    @let open = this.open();
    <div
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : item + '-content'"
      class="absolute top-full z-50 mt-1.5 w-max rounded-md border bg-popover p-2 text-popover-foreground shadow-md"
      [class]="[alignClasses[align], open ? null : 'hidden', this.class()].join(' ')"
      data-navigation-menu-content="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open ? 'open' : 'closed'"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class NavigationMenuContent implements OnInit {
  readonly align = input<NavigationMenuContentAlign, NavigationMenuContentAlign | undefined>(
    "start",
    { transform: (value) => (value === undefined ? "start" : value) },
  );
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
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
  protected readonly alignClasses = alignClasses;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.active();
    this.item();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=navigation-menu-content.ts.map
