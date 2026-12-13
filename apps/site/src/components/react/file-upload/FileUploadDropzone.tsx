import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { Upload01Icon } from "../icon/icons";
import { clickTarget } from "../lib/dom";
import { type ComponentPropsWithRef, type ReactNode, useRef, useState } from "react";

export interface FileUploadDropzoneSlots {
  children?: ReactNode;
}

export type FileUploadDropzoneAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function FileUploadDropzone({
  children,
  className,
  style,
  onDragOver,
  onDragLeave,
  onDrop,
  onKeyDown,
  ...attributes
}: FileUploadDropzoneSlots & FileUploadDropzoneAttributes) {
  const [dragOver, setDragOver] = useState(false);
  const dragOverRef = useRef(dragOver);

  return (
    <div
      role="button"
      tabIndex={0}
      className={cx(
        "flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-muted-foreground/25 px-6 py-8 text-center transition-colors hover:border-muted-foreground/50 hover:bg-muted/50 data-[drag-over=true]:border-primary data-[drag-over=true]:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      data-file-upload-dropzone="true"
      data-drag-over={dragOver ? "true" : undefined}
      onDragOver={(event) => {
        event.preventDefault();
        dragOverRef.current = true;
        setDragOver(dragOverRef.current);
        onDragOver?.(event);
      }}
      onDragLeave={(event) => {
        dragOverRef.current = false;
        setDragOver(dragOverRef.current);
        onDragLeave?.(event);
      }}
      onDrop={(event) => {
        event.preventDefault();
        dragOverRef.current = false;
        setDragOver(dragOverRef.current);
        onDrop?.(event);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") event.preventDefault();
        if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
        onKeyDown?.(event);
      }}
      style={style}
      {...attributes}
    >
      {children ?? (
        <>
          <HugeIcon icon={Upload01Icon} className="size-6 text-muted-foreground" />
          <div className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Click to upload</span> or drag and drop
          </div>
          <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF</p>
        </>
      )}
    </div>
  );
}
//# sourceMappingURL=FileUploadDropzone.tsx.map
