import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { SheetDurationKey, SheetOpenKey } from "./sheet";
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
  selector: "uf-sheet-overlay",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let open = this.open();
    @let duration = this.duration();
    <div
      class="fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm transition-[opacity,display] transition-discrete motion-reduce:transition-none"
      [class]="[open.value ? 'opacity-100 starting:opacity-0' : 'hidden opacity-0', this.class()].join(' ')"
      [style]="{ 'transition-duration': duration.value + 'ms', ...this.style() }"
      data-sheet-overlay="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open.value ? 'open' : 'closed'"
      aria-hidden="true"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    ></div>
  `,
})
export default class SheetOverlay implements OnInit {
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
        this.injector.get(SheetOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  private readonly standard = computed(() => 500);
  protected readonly duration = computed(() =>
    untracked(
      () =>
        this.injector.get(SheetDurationKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.standard),
    ),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
    this.duration();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=sheet-overlay.ts.map
