import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type ButtonSize, type ButtonVariant, buttonClasses } from "./styles";
import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  Directive,
  ElementRef,
  TemplateRef,
  contentChild,
  inject,
  input,
  viewChild,
} from "@angular/core";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  pill?: boolean;
  href?: string;
  disabled?: boolean;
}

/** A template of `Button`'s `leftIcon` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufButtonLeftIcon]" })
export class ButtonLeftIcon {
  static ngTemplateContextGuard(
    _directive: ButtonLeftIcon,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

/** A template of `Button`'s `rightIcon` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufButtonRightIcon]" })
export class ButtonRightIcon {
  static ngTemplateContextGuard(
    _directive: ButtonRightIcon,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

@Component({
  selector: "uf-button",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let variant = this.variant();
    @let size = this.size();
    @let iconOnly = this.iconOnly();
    @let pill = this.pill();
    @let href = this.href();
    @let disabled = this.disabled();
    <ng-template #defaultSlot>
      <ng-content />
    </ng-template>
    @switch (href ? "a" : "button") {
      @case ("a") {
        <a
          [attr.href]="'href' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['href'] : href"
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          [class]="[buttonClasses(variant, size, iconOnly, pill), this.class()].join(' ')"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          @if (this.leftIconTemplate(); as template) {
            <ng-container [ngTemplateOutlet]="template" />
          }
          <ng-container [ngTemplateOutlet]="defaultSlot" />
          @if (this.rightIconTemplate(); as template) {
            <ng-container [ngTemplateOutlet]="template" />
          }
        </a>
      } @case ("button") {
        <button
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : (href ? undefined : disabled) ? '' : null"
          [class]="[buttonClasses(variant, size, iconOnly, pill), this.class()].join(' ')"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          @if (this.leftIconTemplate(); as template) {
            <ng-container [ngTemplateOutlet]="template" />
          }
          <ng-container [ngTemplateOutlet]="defaultSlot" />
          @if (this.rightIconTemplate(); as template) {
            <ng-container [ngTemplateOutlet]="template" />
          }
        </button>
      }
    }
    <ng-content select="[ufButtonLeftIcon]" />
    <ng-content select="[ufButtonRightIcon]" />
  `,
})
export default class Button {
  readonly variant = input<ButtonVariant, ButtonVariant | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly size = input<ButtonSize, ButtonSize | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly iconOnly = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly pill = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly href = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  protected readonly leftIconTemplate = contentChild(ButtonLeftIcon, { read: TemplateRef });
  protected readonly rightIconTemplate = contentChild(ButtonRightIcon, { read: TemplateRef });
  readonly ufElement = viewChild<ElementRef<HTMLAnchorElement | HTMLButtonElement>>("ufElement");
  protected readonly buttonClasses = buttonClasses;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=button.ts.map
