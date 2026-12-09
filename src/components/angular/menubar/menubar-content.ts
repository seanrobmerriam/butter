import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { moveMenuFocus } from "../lib/menu";
import { MenubarActiveKey } from "./menubar";
import { MenubarMenuIdKey } from "./menubar-menu";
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

export type MenubarContentAlign = "start" | "center" | "end";

export interface MenubarContentProps {
  align?: MenubarContentAlign;
  /** Pixels between the trigger and the menu. */
  sideOffset?: number;
  /** `mega` is a wide panel of MenubarMegaItems. */
  variant?: "default" | "mega";
}

const alignClasses: Record<MenubarContentAlign, string> = {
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
  selector: "uf-menubar-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let align = this.align();
    @let sideOffset = this.sideOffset();
    @let variant = this.variant();
    @let menu = this.menu();
    @let open = this.open();
    <div
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : menu + '-content'"
      role="menu"
      tabindex="-1"
      class="absolute top-full z-50 overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
      [class]="[variant === 'mega' ? 'min-w-[18rem]' : 'min-w-48', alignClasses[align], open ? null : 'hidden', this.class()].join(' ')"
      [style]="{ 'margin-top': sideOffset + 'px', ...this.style() }"
      data-menu-content="true"
      [attr.data-menu-id]="'data-menu-id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-menu-id'] : menu"
      [attr.data-menubar-variant]="'data-menubar-variant' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-menubar-variant'] : variant"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open ? 'open' : 'closed'"
      (keydown)="onKeydown($event)"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class MenubarContent implements OnInit {
  readonly align = input<MenubarContentAlign, MenubarContentAlign | undefined>("start", {
    transform: (value) => (value === undefined ? "start" : value),
  });
  readonly sideOffset = input<number, number | undefined>(4, {
    transform: (value) => (value === undefined ? 4 : value),
  });
  readonly variant = input<"default" | "mega", "default" | "mega" | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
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
        this.injector.get(MenubarActiveKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  protected readonly menu = computed(() =>
    untracked(
      () => this.injector.get(MenubarMenuIdKey, null, { optional: true, skipSelf: true }) ?? "",
    ),
  );
  protected readonly open = computed(
    () => this.active().value !== null && this.active().value === this.menu(),
  );
  protected readonly alignClasses = alignClasses;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.active();
    this.menu();
  }

  protected onKeydown(event: KeyboardEvent) {
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "Home" ||
      event.key === "End"
    )
      event.preventDefault();
    moveMenuFocus(event.currentTarget, event.key, event.target);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=menubar-content.ts.map
