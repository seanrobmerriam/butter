import HugeIcon from "../icon/HugeIcon";
import { Upload01Icon } from "../icon/icons";
import { clickTarget } from "../lib/dom";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  sync$,
  useSignal,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, onDragOver$, onDragLeave$, onDrop$, onKeyDown$, ...attributes }) => {
  const dragOver = useSignal(false);

  return (
    <div
      role="button"
      tabIndex={0}
      class={[
        "flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-muted-foreground/25 px-6 py-8 text-center transition-colors hover:border-muted-foreground/50 hover:bg-muted/50 data-[drag-over=true]:border-primary data-[drag-over=true]:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      ]}
      data-file-upload-dropzone="true"
      data-drag-over={dragOver.value ? "true" : undefined}
      preventdefault:dragover
      onDragOver$={[
        $(() => {
          dragOver.value = true;
        }),
        onDragOver$,
      ]}
      onDragLeave$={[$(() => (dragOver.value = false)), onDragLeave$]}
      preventdefault:drop
      onDrop$={[
        $(() => {
          dragOver.value = false;
        }),
        onDrop$,
      ]}
      onKeyDown$={[
        sync$((event: KeyboardEvent) => {
          if (event.key === "Enter" || event.key === " ") event.preventDefault();
        }),
        $((event: KeyboardEvent, element: Element) => {
          if (event.key === "Enter" || event.key === " ") clickTarget(element);
        }),
        onKeyDown$,
      ]}
      style={style}
      {...attributes}
    >
      <Slot>
        <HugeIcon icon={Upload01Icon} class={["size-6 text-muted-foreground"]} />
        <div class="text-sm text-muted-foreground">
          <span class="font-medium text-foreground">Click to upload</span> or drag and drop
        </div>
        <p class="text-xs text-muted-foreground">SVG, PNG, JPG or GIF</p>
      </Slot>
    </div>
  );
});
//# sourceMappingURL=FileUploadDropzone.tsx.map
