import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { wireFieldControl } from "./field-control";
import {
  Component,
  ElementRef,
  InjectionToken,
  Injector,
  type OnInit,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  input,
  untracked,
  viewChild,
} from "@angular/core";

export interface FieldProps {
  /** Marks the field invalid: sets aria-invalid on the control and shows FieldError. */
  invalid?: boolean;
}

export interface FieldIds {
  control: string;
  description: string;
  error: string;
}

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const FieldIdsKey = new InjectionToken<FieldIds>("astroaccess.field.ids");

export const FieldInvalidKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.field.invalid",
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
  selector: "uf-field",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: FieldIdsKey, useFactory: () => inject(Field).ids },
    { provide: FieldInvalidKey, useFactory: () => refObject(inject(Field).isInvalid) },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isInvalid = this.isInvalid();
    <div
      #root
      class="grid gap-2"
      data-field="true"
      [attr.data-invalid]="'data-invalid' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-invalid'] : isInvalid ? 'true' : undefined"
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
export default class Field implements OnInit {
  readonly invalid = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly id = `uf-id-field-${inject(idCounter).next++}`;
  readonly ids: FieldIds = {
    control: `${this.id}-control`,
    description: `${this.id}-description`,
    error: `${this.id}-error`,
  };
  readonly isInvalid = computed(() => this.invalid());

  constructor() {
    afterNextRender(() => {
      if (this.root()?.nativeElement)
        wireFieldControl(this.root()!.nativeElement, this.ids, this.invalid());
    });
  }

  ngOnInit(): void {
    let lastInvalid = this.invalid();
    afterRenderEffect(
      () => {
        const value = this.invalid();
        if (Object.is(value, lastInvalid)) return;
        lastInvalid = value;
        untracked(() => {
          if (this.root()?.nativeElement)
            wireFieldControl(this.root()!.nativeElement, this.ids, value);
        });
      },
      { injector: this.injector },
    );
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=field.ts.map
