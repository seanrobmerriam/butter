import HugeIcon from "../icon/HugeIcon";
import { Upload01Icon } from "../icon/icons";
import { clickTarget } from "../lib/dom";
import { type ComponentProps, type JSX, children, createSignal, splitProps } from "solid-js";

export interface FileUploadDropzoneSlots {
  children?: JSX.Element;
}

export default function FileUploadDropzone(
  props: FileUploadDropzoneSlots &
    Omit<
      ComponentProps<"div">,
      "children" | "style" | "onDragOver" | "onDragLeave" | "onDrop" | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onDragOver?: Extract<ComponentProps<"div">["onDragOver"], (event: never) => void>;
      onDragLeave?: Extract<ComponentProps<"div">["onDragLeave"], (event: never) => void>;
      onDrop?: Extract<ComponentProps<"div">["onDrop"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, [
    "children",
    "class",
    "onDragOver",
    "onDragLeave",
    "onDrop",
    "onKeyDown",
  ]);

  const content = children(() => props.children);
  const [dragOver, setDragOver] = createSignal(false);

  return (
    <div
      role="button"
      tabindex="0"
      class={
        props.class
          ? `flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-muted-foreground/25 px-6 py-8 text-center transition-colors hover:border-muted-foreground/50 hover:bg-muted/50 data-[drag-over=true]:border-primary data-[drag-over=true]:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${props.class}`
          : "flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-muted-foreground/25 px-6 py-8 text-center transition-colors hover:border-muted-foreground/50 hover:bg-muted/50 data-[drag-over=true]:border-primary data-[drag-over=true]:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      }
      data-file-upload-dropzone="true"
      data-drag-over={dragOver() ? "true" : undefined}
      onDragOver={(event) => {
        event.preventDefault();
        setDragOver(true);
        props.onDragOver?.(event);
      }}
      onDragLeave={(event) => {
        setDragOver(false);
        props.onDragLeave?.(event);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setDragOver(false);
        props.onDrop?.(event);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") event.preventDefault();
        if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
        props.onKeyDown?.(event);
      }}
      {...others}
    >
      {content() ?? (
        <>
          <HugeIcon icon={Upload01Icon} class="size-6 text-muted-foreground" />
          <div class="text-sm text-muted-foreground">
            <span class="font-medium text-foreground">Click to upload</span> or drag and drop
          </div>
          <p class="text-xs text-muted-foreground">SVG, PNG, JPG or GIF</p>
        </>
      )}
    </div>
  );
}
//# sourceMappingURL=FileUploadDropzone.tsx.map
