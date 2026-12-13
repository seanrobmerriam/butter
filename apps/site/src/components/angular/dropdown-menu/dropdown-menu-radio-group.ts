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

export interface DropdownMenuRadioGroupProps {
  /** The item selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
}

export const DropdownMenuRadioValueKey = new InjectionToken<{ readonly value: string }>(
  "astroaccess.dropdown-menu.radio-value",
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
  selector: "uf-dropdown-menu-radio-group",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    {
      provide: DropdownMenuRadioValueKey,
      useFactory: () => refObject(inject(DropdownMenuRadioGroup).selected),
    },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    <div
      role="presentation"
      class="contents"
      data-menu-radio-group="true"
      (click)="onClick($event)"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div role="group">
        <ng-content />
      </div>
    </div>
  `,
})
export default class DropdownMenuRadioGroup {
  readonly defaultValue = input<string, string | undefined>("", {
    transform: (value) => (value === undefined ? "" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  readonly selected = computed(() => this.value() ?? this.defaultValue());

  protected onClick(event: MouseEvent) {
    const item = ownTarget(
      event.target,
      event.currentTarget,
      "[data-menu-radio-item]",
      "[data-menu-radio-group]",
    );
    const next = item?.dataset["value"];
    if (next !== undefined && !item?.hasAttribute("data-disabled")) this.value.set(next);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=dropdown-menu-radio-group.ts.map
