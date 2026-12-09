import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { ArrowDown01Icon, Cancel01Icon } from "../icon/icons";
import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  Directive,
  ElementRef,
  TemplateRef,
  contentChild,
  inject,
  input,
  output,
  viewChild,
} from "@angular/core";

export interface ComboboxTriggerProps {
  /** The chosen option's label, or the placeholder. */
  label?: string;
  disabled?: boolean;
  /** Shows a clear button, which emits `clear`. */
  clearable?: boolean;
  /** Styles it as a control inside an InputGroup. */
  inputGroupControl?: boolean;
}

/** A template of `ComboboxTrigger`'s `rightIcon` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufComboboxTriggerRightIcon]" })
export class ComboboxTriggerRightIcon {
  static ngTemplateContextGuard(
    _directive: ComboboxTriggerRightIcon,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

@Component({
  selector: "uf-combobox-trigger",
  imports: [HugeIcon, NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let label = this.label();
    @let disabled = this.disabled();
    @let clearable = this.clearable();
    @let inputGroupControl = this.inputGroupControl();
    <div
      class="relative w-full"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <button
        type="button"
        class="flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm border-input focus:ring-ring ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        [class]="inputGroupControl ? 'rounded-none border-0 bg-transparent px-3 focus:ring-0 focus:ring-offset-0' : null"
        data-popover-trigger="true"
        data-combobox-trigger="true"
        [attr.data-slot]="inputGroupControl ? 'input-group-control' : undefined"
        aria-haspopup="listbox"
        [attr.disabled]="disabled ? '' : null"
      >
        <span class="truncate text-left" data-combobox-value="true">{{ label }}</span>
        @if (this.rightIconTemplate(); as template) {
          <ng-container [ngTemplateOutlet]="template" />
        } @else {
          <uf-huge-icon [icon]="ArrowDown01Icon" [size]="'sm'" [class]="'text-muted-foreground'" />
        }
      </button>
      @if (clearable && !disabled) {
        <span class="absolute right-8 top-1/2 flex -translate-y-1/2 items-center">
          <button
            type="button"
            class="inline-flex items-center justify-center rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
            data-combobox-clear="true"
            aria-label="Clear selection"
            (click)="clear.emit()"
          >
            <uf-huge-icon [icon]="Cancel01Icon" [size]="'sm'" />
          </button>
        </span>
      }
    </div>
    <ng-content select="[ufComboboxTriggerRightIcon]" />
  `,
})
export default class ComboboxTrigger {
  readonly label = input<string, string | undefined>("Select an option", {
    transform: (value) => (value === undefined ? "Select an option" : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly clearable = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly inputGroupControl = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly clear = output<void>();
  protected readonly rightIconTemplate = contentChild(ComboboxTriggerRightIcon, {
    read: TemplateRef,
  });
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly ArrowDown01Icon = ArrowDown01Icon;
  protected readonly Cancel01Icon = Cancel01Icon;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=combobox-trigger.ts.map
