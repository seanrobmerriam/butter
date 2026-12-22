// Classes shared by the Carousel parts and the Astro script, which builds the dots itself.

/** A dot; its hit area reaches past the dot so it's easier to tap. */
export const dotClasses =
	"relative size-2 rounded-full bg-muted-foreground/30 transition-colors outline-none after:absolute after:-inset-1.5 hover:bg-muted-foreground/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[active=true]:bg-primary";

/** Previous and next sit beside the slides, or centred above and below them in a vertical carousel. */
export const arrowClasses =
	"absolute top-1/2 z-10 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full border bg-background/80 shadow-sm backdrop-blur-sm transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 in-[[data-carousel][data-orientation=vertical]]:inset-x-0 in-[[data-carousel][data-orientation=vertical]]:mx-auto in-[[data-carousel][data-orientation=vertical]]:translate-y-0";

export const previousClasses = "start-2 in-[[data-carousel][data-orientation=vertical]]:top-2";

export const nextClasses = "end-2 in-[[data-carousel][data-orientation=vertical]]:top-auto in-[[data-carousel][data-orientation=vertical]]:bottom-2";

/** Arrow icons point the way the slides move: flipped right to left, turned in a vertical carousel. */
export const arrowIconClasses = "size-4 rtl:rotate-180 in-[[data-carousel][data-orientation=vertical]]:rotate-90";
