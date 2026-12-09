import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { HoverCardContentIdKey, HoverCardOpenKey } from "./hover-card";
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

export interface HoverCardContentProps {
  align?: FloatingAlign;
  side?: "top" | "bottom";
  /** Pixels between the trigger and the card. */
  sideOffset?: number;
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
  selector: "uf-hover-card-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let align = this.align();
    @let side = this.side();
    @let sideOffset = this.sideOffset();
    @let open = this.open();
    @let id = this.id();
    <div
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : id"
      class="z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none"
      [class]="[floatingClasses(side, align), open.value ? null : 'hidden', this.class()].join(' ')"
      [style]="{ margin: sideOffset + 'px 0', ...this.style() }"
      data-hover-card-content="true"
      [attr.data-side]="'data-side' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-side'] : side"
      [attr.data-align]="'data-align' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-align'] : align"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open.value ? 'open' : 'closed'"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class HoverCardContent implements OnInit {
  readonly align = input<FloatingAlign, FloatingAlign | undefined>("center", {
    transform: (value) => (value === undefined ? "center" : value),
  });
  readonly side = input<"top" | "bottom", "top" | "bottom" | undefined>("bottom", {
    transform: (value) => (value === undefined ? "bottom" : value),
  });
  readonly sideOffset = input<number, number | undefined>(4, {
    transform: (value) => (value === undefined ? 4 : value),
  });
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
        this.injector.get(HoverCardOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  protected readonly id = computed(() =>
    untracked(
      () =>
        this.injector.get(HoverCardContentIdKey, null, { optional: true, skipSelf: true }) ??
        undefined,
    ),
  );
  protected readonly floatingClasses = floatingClasses;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
    this.id();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=hover-card-content.ts.map
