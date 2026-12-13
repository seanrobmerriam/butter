import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type InputGroupButtonSize = "xs" | "sm";

export type InputGroupButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

export interface InputGroupButtonProps {
  size?: InputGroupButtonSize;
  /** Square button sized for a single icon (matches Button's iconOnly). */
  iconOnly?: boolean;
  variant?: InputGroupButtonVariant;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const sizeStyles: Record<InputGroupButtonSize, string> = {
  xs: "h-6 px-2 text-xs",
  sm: "h-7 px-2.5 text-xs",
};
const iconOnlySizeStyles: Record<InputGroupButtonSize, string> = { xs: "size-6", sm: "size-7" };
const variantStyles: Record<InputGroupButtonVariant, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
};

@Component({
  selector: "uf-input-group-button",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let size = this.size();
    @let iconOnly = this.iconOnly();
    @let variant = this.variant();
    @let disabled = this.disabled();
    @let type = this.type();
    <button
      [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : type"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      class="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
      [class]="[iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size], variantStyles[variant], this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </button>
  `,
})
export default class InputGroupButton {
  readonly size = input<InputGroupButtonSize, InputGroupButtonSize | undefined>("xs", {
    transform: (value) => (value === undefined ? "xs" : value),
  });
  readonly iconOnly = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly variant = input<InputGroupButtonVariant, InputGroupButtonVariant | undefined>("ghost", {
    transform: (value) => (value === undefined ? "ghost" : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly type = input<"button" | "submit" | "reset", "button" | "submit" | "reset" | undefined>(
    "button",
    { transform: (value) => (value === undefined ? "button" : value) },
  );
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  protected readonly iconOnlySizeStyles = iconOnlySizeStyles;
  protected readonly sizeStyles = sizeStyles;
  protected readonly variantStyles = variantStyles;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=input-group-button.ts.map
