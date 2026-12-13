import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type AvatarSize = "sm" | "default" | "lg";

export interface AvatarProps {
  size?: AvatarSize;
}

const sizeStyles: Record<AvatarSize, string> = { sm: "size-8", default: "size-10", lg: "size-12" };

@Component({
  selector: "uf-avatar",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let size = this.size();
    <span
      class="relative flex shrink-0 overflow-hidden rounded-full"
      [class]="[sizeStyles[size], this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </span>
  `,
})
export default class Avatar {
  readonly size = input<AvatarSize, AvatarSize | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLSpanElement>>("ufElement");
  protected readonly sizeStyles = sizeStyles;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=avatar.ts.map
