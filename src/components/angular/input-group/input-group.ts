import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, ViewEncapsulation, inject, input, viewChild } from "@angular/core";

export type InputGroupLayout = "inline" | "block";

export interface InputGroupProps {
  /** `inline` lays the parts out in a row (for InputGroupInput), `block` in a column (for InputGroupTextarea). */
  layout?: InputGroupLayout;
}

@Component({
  selector: "uf-input-group",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let layout = this.layout();
    <div
      class="relative flex min-w-0 rounded-md border border-input bg-background"
      [class]="[layout === 'inline' ? 'flex-row items-stretch' : 'flex-col', this.class()].join(' ')"
      data-input-group="true"
      [attr.data-layout]="'data-layout' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-layout'] : layout"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      data-uf-7301953d=""
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
  styleUrl: "./InputGroup.uf.tsx.css",
  encapsulation: ViewEncapsulation.None,
})
export default class InputGroup {
  readonly layout = input<InputGroupLayout, InputGroupLayout | undefined>("inline", {
    transform: (value) => (value === undefined ? "inline" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=input-group.ts.map
