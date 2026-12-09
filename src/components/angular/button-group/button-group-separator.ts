import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type ButtonGroupSeparatorOrientation = "horizontal" | "vertical";

export interface ButtonGroupSeparatorProps {
  orientation?: ButtonGroupSeparatorOrientation;
}

@Component({
  selector: "uf-button-group-separator",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let orientation = this.orientation();
    <div
      role="separator"
      [attr.aria-orientation]="'aria-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-orientation'] : orientation"
      class="bg-border self-stretch"
      [class]="[orientation === 'horizontal' ? 'h-px w-full' : 'w-px', this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    ></div>
  `,
})
export default class ButtonGroupSeparator {
  readonly orientation = input<
    ButtonGroupSeparatorOrientation,
    ButtonGroupSeparatorOrientation | undefined
  >("vertical", { transform: (value) => (value === undefined ? "vertical" : value) });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=button-group-separator.ts.map
