import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { indicatorItemBase } from "../lib/menu-styles";
import { DropdownMenuRadioValueKey } from "./dropdown-menu-radio-group";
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

export interface DropdownMenuRadioItemProps {
  value: string;
  disabled?: boolean;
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
  selector: "uf-dropdown-menu-radio-item",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let disabled = this.disabled();
    @let checked = this.checked();
    <button
      type="button"
      role="menuitemradio"
      [attr.aria-checked]="'aria-checked' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-checked'] : checked ? 'true' : 'false'"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      tabindex="-1"
      data-menu-item="true"
      data-menu-radio-item="true"
      [attr.data-value]="'data-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-value'] : value"
      [attr.data-checked]="'data-checked' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-checked'] : checked ? 'true' : 'false'"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? '' : undefined"
      [class]="[indicatorItemBase, this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <span class="absolute left-2 flex size-3.5 items-center justify-center">
        @if (checked) {
          <svg class="size-2 fill-current" aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
          </svg>
        }
      </span>
      <ng-content />
    </button>
  `,
})
export default class DropdownMenuRadioItem implements OnInit {
  readonly value = input.required<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed(() => "");
  private readonly selected = computed(() =>
    untracked(
      () =>
        this.injector.get(DropdownMenuRadioValueKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  protected readonly checked = computed(() => this.selected().value === this.value());
  protected readonly indicatorItemBase = indicatorItemBase;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.selected();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=dropdown-menu-radio-item.ts.map
