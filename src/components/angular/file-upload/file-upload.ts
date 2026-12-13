import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownPart, ownTarget } from "../lib/dom";
import { droppedFiles, inputFiles, setInputFiles, validateFiles } from "./files";
import {
  Component,
  ElementRef,
  InjectionToken,
  computed,
  inject,
  input as input_1,
  model,
  output,
  signal,
  viewChild,
} from "@angular/core";

export interface FileUploadOptions {
  multiple: boolean;
  accept: string;
  disabled: boolean;
}

export interface FileUploadProps {
  multiple?: boolean;
  /** Accepted types: extensions (`.png`), wildcards (`image/*`) or exact types, comma-separated. */
  accept?: string;
  /** Maximum file size in bytes. */
  maxSize?: number;
  disabled?: boolean;
}

const scope = "[data-file-upload]";

export const FileUploadFilesKey = new InjectionToken<{ readonly value: File[] }>(
  "astroaccess.file-upload.files",
);

export const FileUploadOptionsKey = new InjectionToken<{
  readonly value: FileUploadOptions | undefined;
}>("astroaccess.file-upload.options");

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-file-upload",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: FileUploadFilesKey, useFactory: () => refObject(inject(FileUpload).current) },
    { provide: FileUploadOptionsKey, useFactory: () => refObject(inject(FileUpload).context) },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let disabled = this.disabled();
    @let errors = this.errors();
    <div
      #root
      role="presentation"
      class="file-upload"
      data-file-upload="true"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? 'true' : undefined"
      (click)="onClick($event)"
      (change)="onChange($event)"
      (drop)="onDrop($event)"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
      @if (errors.length > 0) {
        <div data-file-upload-error="true" role="alert" class="space-y-1 text-sm text-destructive">
          @for (message of errors; track index; let index = $index) {
            <p>{{ message }}</p>
          }
        </div>
      }
    </div>
  `,
})
export default class FileUpload {
  readonly multiple = input_1<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly accept = input_1<string, string | undefined>("", {
    transform: (value) => (value === undefined ? "" : value),
  });
  readonly maxSize = input_1<number, number | undefined>(0, {
    transform: (value) => (value === undefined ? 0 : value),
  });
  readonly disabled = input_1<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input_1<string>();
  readonly style = input_1<Record<string, string | null | undefined>>();
  readonly ufAttributes = input_1<Record<string, unknown>>();
  readonly ufListeners = input_1<Listeners>();
  readonly files = model<File[]>([]);
  readonly reject = output<string[]>();
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly errors = signal<string[]>([]);
  readonly current = computed(() => this.files());
  readonly context = computed((): FileUploadOptions | undefined => ({
    multiple: this.multiple(),
    accept: this.accept(),
    disabled: this.disabled(),
  }));

  private input(): HTMLInputElement | null {
    const part = ownPart(this.root()?.nativeElement ?? null, "[data-file-upload-input]", scope);
    return part instanceof HTMLInputElement ? part : null;
  }

  private accept_(incoming: FileList | null) {
    if (this.disabled() || !incoming) return;
    const { valid, rejected } = validateFiles(incoming, this.accept(), this.maxSize());
    const next = this.multiple() ? valid : valid.slice(0, 1);
    this.files.set(next);
    this.errors.set(rejected.map((rejection) => rejection.message));
    setInputFiles(this.input(), next);
    if (rejected.length > 0) this.reject.emit(this.errors());
  }

  private remove(index: number) {
    const next = this.files().filter((_, i) => i !== index);
    this.files.set(next);
    setInputFiles(this.input(), next);
  }

  protected onClick(event: MouseEvent) {
    const self = event.currentTarget;
    const removeButton = ownTarget(event.target, self, "[data-file-upload-remove]", scope);
    if (removeButton) {
      this.remove(Number(removeButton.dataset["index"] ?? "-1"));
      return;
    }
    if (this.disabled()) return;
    if (
      ownTarget(
        event.target,
        self,
        "[data-file-upload-trigger], [data-file-upload-dropzone]",
        scope,
      )
    )
      this.input()?.click();
  }

  protected onChange(event: Event) {
    if (ownTarget(event.target, event.currentTarget, "[data-file-upload-input]", scope))
      this.accept_(inputFiles(event.target));
  }

  protected onDrop(event: DragEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-file-upload-dropzone]", scope)) {
      this.accept_(droppedFiles(event.dataTransfer));
    }
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=file-upload.ts.map
