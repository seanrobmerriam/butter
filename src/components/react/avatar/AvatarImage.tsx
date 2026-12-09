import { cx } from "../_unframework/cx";
import { type ComponentPropsWithRef, useRef, useState } from "react";

export interface AvatarImageProps {
  src: string;
  alt: string;
}

export type AvatarImageAttributes = Omit<ComponentPropsWithRef<"img">, "src" | "alt" | "children">;

export default function AvatarImage({
  src,
  alt,
  className,
  style,
  onError,
  ...attributes
}: AvatarImageProps & AvatarImageAttributes) {
  const [failed, setFailed] = useState(false);
  const failedRef = useRef(failed);

  return (
    <img
      src={src}
      alt={alt}
      className={cx(
        "absolute inset-0 aspect-square h-full w-full object-cover z-10",
        failed ? "hidden" : null,
        className,
      )}
      onError={(event) => {
        failedRef.current = true;
        setFailed(failedRef.current);
        onError?.(event);
      }}
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=AvatarImage.tsx.map
