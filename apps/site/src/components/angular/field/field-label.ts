import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { FieldIdsKey } from "./field";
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

export interface FieldLabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

@Component({
  selector: "uf-field-label",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let required = this.required();
    @let ids = this.ids();
    <label
      [attr.for]="'for' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['for'] : ids?.control"
      class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      data-field-label="true"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
      @if (required) {
        <span class="text-destructive ml-1">*</span>
      }
    </label>
  `,
})
export default class FieldLabel implements OnInit {
  readonly required = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLLabelElement>>("ufElement");
  private readonly injector = inject(Injector);
  protected readonly ids = computed(() =>
    untracked(
      () => this.injector.get(FieldIdsKey, null, { optional: true, skipSelf: true }) ?? undefined,
    ),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.ids();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=field-label.ts.map
