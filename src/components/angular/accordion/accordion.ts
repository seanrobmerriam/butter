import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownTarget } from "../lib/dom";
import {
  Component,
  ElementRef,
  InjectionToken,
  computed,
  inject,
  input,
  model,
  viewChild,
} from "@angular/core";

export type AccordionType = "single" | "multiple";

export interface AccordionProps {
  /** `single` keeps at most one item open; `multiple` lets any number be open. */
  type?: AccordionType;
  /** The items open at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

export const AccordionOpenKey = new InjectionToken<{ readonly value: string[] }>(
  "astroaccess.accordion.open",
);

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-accordion",
  imports: [ScopeAttributes, Fallthrough],
  providers: [{ provide: AccordionOpenKey, useFactory: () => refObject(inject(Accordion).open) }],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let type = this.type();
    <div
      role="presentation"
      class="w-full"
      data-accordion="true"
      [attr.data-type]="'data-type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-type'] : type"
      (click)="onClick($event)"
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
export default class Accordion {
  readonly type = input<AccordionType, AccordionType | undefined>("single", {
    transform: (value) => (value === undefined ? "single" : value),
  });
  readonly defaultValue = input<string[], string[] | undefined>([], {
    transform: (value) => (value === undefined ? [] : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string[]>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  readonly open = computed(() => this.value() ?? this.defaultValue());

  protected onClick(event: MouseEvent) {
    const trigger = ownTarget(
      event.target,
      event.currentTarget,
      "[data-accordion-trigger]",
      "[data-accordion]",
    );
    const item = trigger?.dataset["value"];
    if (item === undefined) return;
    const current = this.open();
    if (current.includes(item)) this.value.set(current.filter((v) => v !== item));
    else this.value.set(this.type() === "single" ? [item] : [...current, item]);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=accordion.ts.map
