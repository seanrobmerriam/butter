/** Classes shared by the menu families' parts. */

export const itemBase =
	"relative flex w-full cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground hover:bg-accent hover:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

export const indicatorItemBase =
	"relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-left text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground hover:bg-accent hover:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

export const destructiveItem =
	"text-destructive focus:bg-destructive/10 focus:text-destructive hover:bg-destructive/10 hover:text-destructive";

export const subTriggerOpen = "data-[state=open]:bg-accent data-[state=open]:text-accent-foreground";

export const contentBase =
	"z-50 min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md";

export const subContentBase =
	"absolute left-full top-0 z-[60] ml-1 w-max min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md";
