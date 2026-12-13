import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { Upload01Icon } from "../icon/icons";
import { clickTarget } from "../lib/dom";
import { Component, ElementRef, inject, input, signal, viewChild } from "@angular/core";

@Component({
  selector: "uf-file-upload-dropzone",
  imports: [HugeIcon, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let dragOver = this.dragOver();
    <div
      role="button"
      tabindex="0"
      class="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-muted-foreground/25 px-6 py-8 text-center transition-colors hover:border-muted-foreground/50 hover:bg-muted/50 data-[drag-over=true]:border-primary data-[drag-over=true]:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      data-file-upload-dropzone="true"
      [attr.data-drag-over]="'data-drag-over' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-drag-over'] : dragOver ? 'true' : undefined"
      (dragover)="onDragover($event)"
      (dragleave)="onDragleave()"
      (drop)="onDrop($event)"
      (keydown)="onKeydown($event)"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content>
        <uf-huge-icon [icon]="Upload01Icon" [class]="'size-6 text-muted-foreground'" />
        <div
          class="text-sm text-muted-foreground"
        ><span class="font-medium text-foreground">Click to upload</span> or drag and drop</div>
        <p class="text-xs text-muted-foreground">SVG, PNG, JPG or GIF</p>
      </ng-content>
    </div>
  `,
})
export default class FileUploadDropzone {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly dragOver = signal(false);
  protected readonly Upload01Icon = Upload01Icon;

  protected onDragover(event: DragEvent) {
    event.preventDefault();
    this.dragOver.set(true);
  }

  protected onDragleave() {
    this.dragOver.set(false);
  }

  protected onDrop(event: DragEvent) {
    event.preventDefault();
    this.dragOver.set(false);
  }

  protected onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
    if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=file-upload-dropzone.ts.map
