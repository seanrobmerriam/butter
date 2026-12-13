import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, signal, viewChild } from "@angular/core";

export interface AvatarImageProps {
  src: string;
  alt: string;
}

@Component({
  selector: "uf-avatar-image",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let src = this.src();
    @let alt = this.alt();
    @let failed = this.failed();
    <img
      [attr.src]="'src' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['src'] : src"
      [attr.alt]="'alt' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['alt'] : alt"
      class="absolute inset-0 aspect-square h-full w-full object-cover z-10"
      [class]="[failed ? 'hidden' : null, this.class()].join(' ')"
      (error)="onError()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    />
  `,
})
export default class AvatarImage {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLImageElement>>("ufElement");
  protected readonly failed = signal(false);

  protected onError() {
    this.failed.set(true);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=avatar-image.ts.map
