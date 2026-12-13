import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { indicatorItemBase } from "../lib/menu-styles";
import { Component, ElementRef, inject, input, model, viewChild } from "@angular/core";

export interface DropdownMenuCheckboxItemProps {
  disabled?: boolean;
}

@Component({
  selector: "uf-dropdown-menu-checkbox-item",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let disabled = this.disabled();
    @let checked = this.checked();
    <button
      type="button"
      role="menuitemcheckbox"
      [attr.aria-checked]="'aria-checked' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-checked'] : checked ? 'true' : 'false'"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      tabindex="-1"
      data-menu-item="true"
      data-menu-checkbox-item="true"
      [attr.data-checked]="'data-checked' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-checked'] : checked ? 'true' : 'false'"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? '' : undefined"
      [class]="[indicatorItemBase, this.class()].join(' ')"
      (click)="onClick()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <span class="absolute left-2 flex size-3.5 items-center justify-center">
        @if (checked) {
          <svg
            class="size-4"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        }
      </span>
      <ng-content />
    </button>
  `,
})
export default class DropdownMenuCheckboxItem {
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly checked = model<boolean>(false);
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  protected readonly indicatorItemBase = indicatorItemBase;

  protected onClick() {
    this.checked.set(!this.checked());
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=dropdown-menu-checkbox-item.ts.map
