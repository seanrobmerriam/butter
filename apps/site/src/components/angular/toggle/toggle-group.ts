import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownTarget } from "../lib/dom";
import type { ToggleSize, ToggleVariant } from "./styles";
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

export interface ToggleGroupContext {
  variant: ToggleVariant;
  size: ToggleSize;
  disabled: boolean;
}

export interface ToggleGroupProps {
  /** `single` presses at most one item; `multiple` any number. */
  type?: "single" | "multiple";
  variant?: ToggleVariant;
  size?: ToggleSize;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  /** The items pressed at first, when `v-model:value` isn't bound. */
  defaultValue?: string[];
}

const joined = {
  horizontal:
    "flex-row items-center [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-r-none [&>*:last-child:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:-ml-px",
  vertical:
    "flex-col items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:first-child:not(:last-child)]:rounded-b-none [&>*:last-child:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:-mt-px",
};
const scope = "[data-toggle-group]";

export const ToggleGroupValueKey = new InjectionToken<{ readonly value: string[] }>(
  "astroaccess.toggle-group.value",
);

export const ToggleGroupContextKey = new InjectionToken<{
  readonly value: ToggleGroupContext | undefined;
}>("astroaccess.toggle-group.context");

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-toggle-group",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: ToggleGroupValueKey, useFactory: () => refObject(inject(ToggleGroup).pressed) },
    { provide: ToggleGroupContextKey, useFactory: () => refObject(inject(ToggleGroup).context) },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let type = this.type();
    @let orientation = this.orientation();
    @let disabled = this.disabled();
    <div
      role="presentation"
      class="contents"
      (click)="onClick($event)"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div
        role="group"
        data-toggle-group="true"
        [attr.data-type]="type"
        [attr.data-orientation]="orientation"
        [attr.data-disabled]="disabled ? 'true' : undefined"
        class="inline-flex"
        [class]="joined[orientation]"
      >
        <ng-content />
      </div>
    </div>
  `,
})
export default class ToggleGroup {
  readonly type = input<"single" | "multiple", "single" | "multiple" | undefined>("single", {
    transform: (value) => (value === undefined ? "single" : value),
  });
  readonly variant = input<ToggleVariant, ToggleVariant | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly size = input<ToggleSize, ToggleSize | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly orientation = input<"horizontal" | "vertical", "horizontal" | "vertical" | undefined>(
    "horizontal",
    { transform: (value) => (value === undefined ? "horizontal" : value) },
  );
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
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
  readonly pressed = computed(() => this.value() ?? this.defaultValue());
  readonly context = computed((): ToggleGroupContext | undefined => ({
    variant: this.variant(),
    size: this.size(),
    disabled: this.disabled(),
  }));
  protected readonly joined = joined;

  protected onClick(event: MouseEvent) {
    const item = ownTarget(event.target, event.currentTarget, "[data-toggle-group-item]", scope);
    const itemValue = item?.dataset["value"];
    if (itemValue === undefined || item?.hasAttribute("disabled")) return;
    const current = this.pressed();
    if (current.includes(itemValue)) this.value.set(current.filter((v) => v !== itemValue));
    else this.value.set(this.type() === "single" ? [itemValue] : [...current, itemValue]);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=toggle-group.ts.map
