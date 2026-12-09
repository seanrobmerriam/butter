import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupProps {
  orientation?: ButtonGroupOrientation;
}

const orientationStyles: Record<ButtonGroupOrientation, string> = {
  horizontal: [
    "flex-row",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-r-none",
    "[&>*:last-child:not(:first-child)]:rounded-l-none",
    "[&>*:not(:first-child)]:-ml-px",
  ].join(" "),
  vertical: [
    "flex-col",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-b-none",
    "[&>*:last-child:not(:first-child)]:rounded-t-none",
    "[&>*:not(:first-child)]:-mt-px",
  ].join(" "),
};

@Component({
  selector: "uf-button-group",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let orientation = this.orientation();
    <div
      role="group"
      class="inline-flex"
      [class]="[orientationStyles[orientation], this.class()].join(' ')"
      [attr.data-orientation]="'data-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-orientation'] : orientation"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class ButtonGroup {
  readonly orientation = input<ButtonGroupOrientation, ButtonGroupOrientation | undefined>(
    "horizontal",
    { transform: (value) => (value === undefined ? "horizontal" : value) },
  );
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly orientationStyles = orientationStyles;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=button-group.ts.map
