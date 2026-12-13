import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./dropdown-menu";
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

export interface DropdownMenuContentProps {
  align?: FloatingAlign;
  side?: "bottom" | "left" | "right";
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
  selector: "uf-dropdown-menu-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let align = this.align();
    @let side = this.side();
    @let open = this.open();
    @let id = this.id();
    <div
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : id"
      role="menu"
      tabindex="-1"
      class="m-1"
      [class]="[contentBase, floatingClasses(side, align), open.value ? null : 'hidden', this.class()].join(' ')"
      data-menu-content="true"
      [attr.data-side]="'data-side' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-side'] : side"
      [attr.data-align]="'data-align' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-align'] : align"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open.value ? 'open' : 'closed'"
      (keydown)="onKeydown($event)"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class DropdownMenuContent implements OnInit {
  readonly align = input<FloatingAlign, FloatingAlign | undefined>("end", {
    transform: (value) => (value === undefined ? "end" : value),
  });
  readonly side = input<"bottom" | "left" | "right", "bottom" | "left" | "right" | undefined>(
    "bottom",
    { transform: (value) => (value === undefined ? "bottom" : value) },
  );
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly closed = computed(() => false);
  protected readonly open = computed(() =>
    untracked(
      () =>
        this.injector.get(DropdownMenuOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  protected readonly id = computed(() =>
    untracked(
      () =>
        this.injector.get(DropdownMenuContentIdKey, null, { optional: true, skipSelf: true }) ??
        undefined,
    ),
  );
  protected readonly contentBase = contentBase;
  protected readonly floatingClasses = floatingClasses;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
    this.id();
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
//# sourceMappingURL=dropdown-menu-content.ts.map
