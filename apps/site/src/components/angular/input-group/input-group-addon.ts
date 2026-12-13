import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end";

export interface InputGroupAddonProps {
  /** Where the addon sits: beside the input (`inline-*`) or above/below a textarea (`block-*`). */
  align?: InputGroupAddonAlign;
}

@Component({
  selector: "uf-input-group-addon",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let align = this.align();
    <div
      class="flex items-center gap-1 text-muted-foreground"
      [class]="[align === 'inline-start' || align === 'inline-end' ? 'px-3' : 'px-3 py-2', this.class()].join(' ')"
      data-input-group-addon="true"
      [attr.data-align]="'data-align' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-align'] : align"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class InputGroupAddon {
  readonly align = input<InputGroupAddonAlign, InputGroupAddonAlign | undefined>("inline-start", {
    transform: (value) => (value === undefined ? "inline-start" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=input-group-addon.ts.map
