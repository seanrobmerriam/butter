import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { clickTarget } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./command-dialog";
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
  selector: "uf-command-dialog-trigger",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let open = this.open();
    @let ids = this.ids();
    <span
      data-command-dialog-trigger="true"
      class="inline-block cursor-pointer"
      role="button"
      tabindex="0"
      aria-haspopup="dialog"
      [attr.aria-expanded]="'aria-expanded' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-expanded'] : open.value ? 'true' : 'false'"
      [attr.aria-controls]="'aria-controls' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-controls'] : ids?.content"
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
export default class CommandDialogTrigger implements OnInit {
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
        this.injector.get(CommandDialogOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  protected readonly ids = computed(() =>
    untracked(
      () =>
        this.injector.get(CommandDialogIdsKey, null, { optional: true, skipSelf: true }) ??
        undefined,
    ),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
    this.ids();
  }

  protected onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
    if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=command-dialog-trigger.ts.map
