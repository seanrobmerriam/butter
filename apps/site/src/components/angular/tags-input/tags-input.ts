import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { addTag } from "./tags";
import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
  signal,
  viewChild,
} from "@angular/core";

export interface TagsInputProps {
  /** Form field name — a hidden input carries each tag. */
  name?: string;
  /** Initial tags, when `v-model:value` isn't bound. */
  defaultValue?: string[];
  placeholder?: string;
  /** Maximum number of tags */
  max?: number;
  disabled?: boolean;
}

@Component({
  selector: "uf-tags-input",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let name = this.name();
    @let placeholder = this.placeholder();
    @let disabled = this.disabled();
    @let tags = this.tags();
    @let full = this.full();
    <div
      role="presentation"
      class="flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent px-2 py-1.5 text-sm transition duration-300 ease-in-out focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5 aria-invalid:border-destructive"
      [class]="[disabled ? 'pointer-events-none cursor-not-allowed bg-input/50 opacity-50' : null, this.class()].join(' ')"
      data-tags-input="true"
      (click)="onClick()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @for (tag of tags; track tag; let index = $index) {
        <span
          class="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
          data-tags-input-tag="true"
        >
          <span>{{ tag }}</span>
          <button
            type="button"
            class="inline-flex items-center justify-center rounded-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            [attr.aria-label]="'Remove ' + tag"
            (click)="remove(index)"
          >
            <svg
              class="size-3"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          @if (name) {
            <input type="hidden" [attr.name]="name" [attr.value]="tag" />
          }
        </span>
      }
      <input
        #field
        type="text"
        class="min-w-24 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        [attr.placeholder]="full ? '' : placeholder"
        [attr.disabled]="disabled || full ? '' : null"
        data-tags-input-field="true"
        [value]="this.draft()"
        (input)="this.draft.set(field.value)"
        (keydown)="onKeydown_1($event)"
        (blur)="commit()"
      />
    </div>
  `,
})
export default class TagsInput {
  readonly name = input<string>();
  readonly defaultValue = input<string[], string[] | undefined>([], {
    transform: (value) => (value === undefined ? [] : value),
  });
  readonly placeholder = input<string, string | undefined>("Add tag…", {
    transform: (value) => (value === undefined ? "Add tag…" : value),
  });
  readonly max = input<number>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string[]>();
  private readonly field = viewChild<ElementRef<HTMLInputElement>>("field");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly draft = signal("");
  protected readonly tags = computed(() => this.value() ?? this.defaultValue());
  protected readonly full = computed(
    () => this.max() !== undefined && this.tags().length >= this.max()!,
  );

  protected commit() {
    const next = addTag(this.tags(), this.draft(), this.max());
    if (next !== this.tags()) this.value.set(next);
    this.draft.set("");
  }

  private onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === ",") this.commit();
    else if (event.key === "Backspace" && this.draft() === "" && this.tags().length > 0)
      this.value.set(this.tags().slice(0, -1));
  }

  protected remove(index: number) {
    this.value.set(this.tags().filter((_, i) => i !== index));
    this.field()?.nativeElement.focus();
  }

  protected onClick() {
    this.field()?.nativeElement.focus();
  }

  protected onKeydown_1(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === ",") event.preventDefault();
    this.onKeydown(event);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=tags-input.ts.map
