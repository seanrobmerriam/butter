import Carousel from "../src/carousel/Carousel.uf.tsx";
import CarouselContent from "../src/carousel/CarouselContent.uf.tsx";
import CarouselDots from "../src/carousel/CarouselDots.uf.tsx";
import CarouselItem from "../src/carousel/CarouselItem.uf.tsx";
import CarouselNext from "../src/carousel/CarouselNext.uf.tsx";
import CarouselPrevious from "../src/carousel/CarouselPrevious.uf.tsx";

/**
 * Arrows, dots and swiping.
 * @category Carousel
 */
export default function CarouselBasic() {
	return (
		<Carousel class="w-96">
			<CarouselContent>
				<CarouselItem>
					<div class="flex h-40 items-center justify-center rounded-md bg-muted text-2xl">1</div>
				</CarouselItem>
				<CarouselItem>
					<div class="flex h-40 items-center justify-center rounded-md bg-muted text-2xl">2</div>
				</CarouselItem>
				<CarouselItem>
					<div class="flex h-40 items-center justify-center rounded-md bg-muted text-2xl">3</div>
				</CarouselItem>
			</CarouselContent>
			<CarouselPrevious />
			<CarouselNext />
			<CarouselDots />
		</Carousel>
	);
}
