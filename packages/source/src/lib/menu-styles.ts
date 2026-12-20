/** Classes shared by the menu families' parts. */

export const itemBase =
	"relative flex w-full cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-start text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground hover:bg-accent hover:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

export const indicatorItemBase =
	"group/menu-item relative flex w-full cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 ps-8 pe-2 text-start text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground hover:bg-accent hover:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

/**
 * Where a checkbox or radio item's tick or dot sits. It is always rendered and hidden while the
 * item (a `group/menu-item`) is unchecked, so a page script only has to flip `data-checked`.
 */
export const indicatorSlot =
	"absolute start-2 flex size-4 items-center justify-center group-data-[checked=false]/menu-item:invisible";

export const destructiveItem =
	"text-destructive-foreground focus:bg-destructive/10 focus:text-destructive-foreground hover:bg-destructive/10 hover:text-destructive-foreground";

export const subTriggerOpen = "data-[state=open]:bg-accent data-[state=open]:text-accent-foreground";

/** The chevron at the end of a submenu's trigger, which points the other way right to left. */
export const subTriggerChevron = "ms-auto rtl:rotate-180";

export const contentBase =
	"z-50 w-max min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md outline-none";

export const subContentBase =
	"absolute start-full top-0 z-[60] ms-1 w-max min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md outline-none";

export const labelBase = "px-2 py-1.5 text-sm font-semibold";

export const separatorBase = "-mx-1 my-1 h-px bg-border";

/** A keyboard shortcut shown at the end of an item. */
export const shortcutBase = "ms-auto text-xs tracking-widest text-muted-foreground";
