import type { SvgListeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { Loading03Icon } from "../icon/icons";
import { Component, ElementRef, computed, inject, input, viewChild } from "@angular/core";

export type SpinnerSize = "sm" | "default" | "lg";

export interface SpinnerProps {
  size?: SpinnerSize;
  /** Accessible loading announcement for screen readers */
  label?: string;
  color?: string;
}

const sizeStyles: Record<SpinnerSize, string> = { sm: "size-4", default: "size-6", lg: "size-8" };

@Component({
  selector: "uf-spinner",
  imports: [HugeIcon, ScopeAttributes],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let size = this.size();
    @let label = this.label();
    @let color = this.color();
    <span
      role="status"
      class="contents"
      [class]="this.class()"
      [style]="this.style()"
      [ufScope]="this.host"
    >
      <uf-huge-icon
        [icon]="Loading03Icon"
        [color]="color"
        [class]="['animate-spin text-muted-foreground', sizeStyles[size]].join(' ')"
        #ufElement
        [ufAttributes]="this.ufAttributes()"
        [ufListeners]="this.ufListeners()"
      />
      <span class="sr-only">{{ label }}</span>
    </span>
  `,
})
export default class Spinner {
  readonly size = input<SpinnerSize, SpinnerSize | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly label = input<string, string | undefined>("Loading", {
    transform: (value) => (value === undefined ? "Loading" : value),
  });
  readonly color = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<SvgListeners>();
  private readonly restComponent = viewChild("ufElement", { read: HugeIcon });
  readonly ufElement = computed(() => this.restComponent()?.ufElement());
  protected readonly Loading03Icon = Loading03Icon;
  protected readonly sizeStyles = sizeStyles;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=spinner.ts.map
