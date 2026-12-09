import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { FileUploadFilesKey } from "./file-upload";
import { formatFileSize } from "./files";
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

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-file-upload-preview",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let files = this.files();
    <div
      class="flex flex-col gap-2"
      data-file-upload-preview="true"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @for (file of files.value; track file.name + "-" + file.size + "-" + index; let index = $index) {
        <div class="flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm">
          <svg
            class="size-4"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          </svg>
          <span class="flex-1 truncate">{{ file.name }}</span>
          <span class="text-muted-foreground text-xs">{{ formatFileSize(file.size) }}</span>
          <button
            type="button"
            class="text-muted-foreground hover:text-foreground"
            [attr.aria-label]="'Remove ' + file.name"
            data-file-upload-remove="true"
            [attr.data-index]="index"
          >
            <svg
              class="size-4"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      }
    </div>
  `,
})
export default class FileUploadPreview implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed((): File[] => []);
  protected readonly files = computed(() =>
    untracked(
      () =>
        this.injector.get(FileUploadFilesKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  protected readonly formatFileSize = formatFileSize;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.files();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=file-upload-preview.ts.map
