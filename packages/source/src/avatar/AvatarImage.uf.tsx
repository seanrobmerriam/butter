import { onMounted, ref, useTemplateRef } from "@uxfront/unframework";

export interface AvatarImageProps {
	src: string;
	alt: string;
}

// The image covers the fallback; once it fails to load, it hides and the fallback shows. An image
// that failed before the page's script ran (a server-rendered page) is caught when it mounts. In
// Astro, AvatarImage.client.ts does the same in the browser.
export default function AvatarImage({ src, alt }: AvatarImageProps) {
	const image = useTemplateRef<HTMLImageElement>();
	const failed = ref(false);

	onMounted(() => {
		if (image.value?.complete && image.value.naturalWidth === 0) failed.value = true;
	});

	return (
		<img
			ref={image}
			src={src}
			alt={alt}
			class={["absolute inset-0 z-10 aspect-square h-full w-full object-cover", failed.value ? "hidden" : null]}
			data-avatar-image
			data-slot="avatar-image"
			onError={() => (failed.value = true)}
		/>
	);
}
