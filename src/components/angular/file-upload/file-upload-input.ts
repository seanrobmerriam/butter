import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type FileUploadOptions, FileUploadOptionsKey } from "./file-upload";
import {
  Component,
  ElementRef,
  Injector,
  type OnInit,
  computed,
  inject,
  input,
  untracked,
  viewChild,
} from "@angular/core";

export interface FileUploadInputProps {
  name?: string;
}

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-file-upload-input",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let name = this.name();
    @let options = this.options();
    <input
      type="file"
      [attr.name]="'name' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['name'] : name"
      [attr.multiple]="'multiple' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['multiple'] : options.value?.multiple ?? false ? '' : null"
      [attr.accept]="'accept' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['accept'] : options.value?.accept || undefined"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : options.value?.disabled ?? false ? '' : null"
      class="sr-only"
      tabindex="-1"
      data-file-upload-input="true"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    />
  `,
})
export default class FileUploadInput implements OnInit {
  readonly name = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLInputElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly alone = computed((): FileUploadOptions | undefined => undefined);
  protected readonly options = computed(() =>
    untracked(
      () =>
        this.injector.get(FileUploadOptionsKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.alone),
    ),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.options();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=file-upload-input.ts.map
