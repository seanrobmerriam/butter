import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { FieldIdsKey, FieldInvalidKey } from "./field";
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
  selector: "uf-field-error",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let ids = this.ids();
    @let invalid = this.invalid();
    <p
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : ids?.error"
      class="text-sm font-medium text-destructive"
      [class]="[invalid.value ? null : 'hidden', this.class()].join(' ')"
      data-field-error="true"
      role="alert"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </p>
  `,
})
export default class FieldError implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLParagraphElement>>("ufElement");
  private readonly injector = inject(Injector);
  protected readonly ids = computed(() =>
    untracked(
      () => this.injector.get(FieldIdsKey, null, { optional: true, skipSelf: true }) ?? undefined,
    ),
  );
  private readonly valid = computed(() => false);
  protected readonly invalid = computed(() =>
    untracked(
      () =>
        this.injector.get(FieldInvalidKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.valid),
    ),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.ids();
    this.invalid();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=field-error.ts.map
