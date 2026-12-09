import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

@Component({
  selector: "uf-input-otp-group",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    <div
      class="flex items-center [&amp;>[data-otp-slot-wrapper]:not(:first-child):not(:last-child)_[data-otp-slot]]:rounded-none [&amp;>[data-otp-slot-wrapper]:first-child:not(:last-child)_[data-otp-slot]]:rounded-r-none [&amp;>[data-otp-slot-wrapper]:last-child:not(:first-child)_[data-otp-slot]]:rounded-l-none [&amp;>[data-otp-slot-wrapper]:not(:first-child)_[data-otp-slot]]:-ml-px"
      data-otp-group="true"
      role="group"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class InputOTPGroup {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=input-otp-group.ts.map
