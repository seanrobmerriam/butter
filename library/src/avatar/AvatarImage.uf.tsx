import { ref } from "@uxfront/unframework";

export interface AvatarImageProps {
	src: string;
	alt: string;
}

// The image covers the fallback; once it fails to load, it hides and the fallback shows.
export default function AvatarImage({ src, alt }: AvatarImageProps) {
	const failed = ref(false);
	return (
		<img
			src={src}
			alt={alt}
			class={["absolute inset-0 aspect-square h-full w-full object-cover z-10", failed.value ? "hidden" : null]}
			onError={() => (failed.value = true)}
		/>
	);
}
