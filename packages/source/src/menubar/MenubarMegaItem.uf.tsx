import { defineSlots, type Element } from "@uxfront/unframework";
import { clickTarget } from "../lib/dom";

export interface MenubarMegaItemProps {
	title: string;
	description?: string;
	/** Links the item, unless it's disabled. */
	href?: string;
	disabled?: boolean;
	variant?: "default" | "simple";
}

export default function MenubarMegaItem({ title, description, href, disabled = false, variant = "default" }: MenubarMegaItemProps) {
	const slots = defineSlots<{ default?(): Element; leftIcon?(): Element }>();
	return (
		<component
			is={href && !disabled ? "a" : "div"}
			href={href && !disabled ? href : undefined}
			role="menuitem"
			tabindex="-1"
			data-menu-item
			data-menu-mega-item
			data-slot="menubar-mega-item"
			data-variant={variant}
			data-disabled={disabled ? "" : undefined}
			class={[
				variant === "simple"
					? "flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-start outline-none transition-colors"
					: "flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-start outline-none transition-colors",
				"focus:bg-accent focus:text-accent-foreground hover:bg-accent/50",
				"data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
				"[&_svg]:pointer-events-none [&_svg]:shrink-0",
			]}
			onKeydown={(event) => {
				if (event.key === "Enter" || event.key === " ") event.preventDefault();
				if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
			}}
		>
			{slots.leftIcon ? (
				<span
					class={[
						"inline-flex items-center justify-center text-foreground size-4 [&_svg]:size-4",
						variant === "simple" ? null : "mb-1",
					]}
				>
					{slots.leftIcon?.()}
				</span>
			) : null}
			<span class={["min-w-0", variant === "simple" ? "flex-1" : null]}>
				<span class="block font-medium leading-none text-sm">{title}</span>
				{description ? <span class="mt-1 block text-sm leading-[1.45] text-muted-foreground">{description}</span> : null}
			</span>
			{slots.default?.()}
		</component>
	);
}
