import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useSignal,
} from "@qwik.dev/core";

export interface AvatarImageProps {
  src: string;
  alt: string;
}

export default component$<
  AvatarImageProps &
    Omit<PropsOf<"img">, "src" | "alt" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ src, alt, class: className, style, onError$, ...attributes }) => {
  const failed = useSignal(false);

  return (
    <img
      src={src}
      alt={alt}
      class={[
        "absolute inset-0 aspect-square h-full w-full object-cover z-10",
        failed.value ? "hidden" : null,
        className,
      ]}
      onError$={[$(() => (failed.value = true)), onError$]}
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=AvatarImage.tsx.map
