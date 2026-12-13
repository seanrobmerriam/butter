import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import {
  ContextMenuOpenKey,
  type ContextMenuPosition,
  ContextMenuPositionKey,
} from "./context-menu";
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
  selector: "uf-context-menu-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let open = this.open();
    @let position = this.position();
    <div
      role="menu"
      tabindex="-1"
      class="fixed"
      [class]="[contentBase, open.value ? null : 'hidden', this.class()].join(' ')"
      [style]="{ left: position.value.x + 'px', top: position.value.y + 'px', ...this.style() }"
      data-menu-content="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open.value ? 'open' : 'closed'"
      (keydown)="onKeydown($event)"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class ContextMenuContent implements OnInit {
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
        this.injector.get(ContextMenuOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  private readonly origin = computed((): ContextMenuPosition => ({ x: 0, y: 0 }));
  protected readonly position = computed(() =>
    untracked(
      () =>
        this.injector.get(ContextMenuPositionKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.origin),
    ),
  );
  protected readonly contentBase = contentBase;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
    this.position();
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
//# sourceMappingURL=context-menu-content.ts.map
