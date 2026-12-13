import { defineSlots, type Element } from "@uxfront/unframework";

// The variant and size types live in ./styles, with the class tables.
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./styles";


export interface ButtonProps {
	variant?: ButtonVariant;
	size?: ButtonSize;
	iconOnly?: boolean;
	pill?: boolean;
	href?: string;
	disabled?: boolean;
}

export default function Button({
	variant = "default",
	size = "default",
	iconOnly = false,
	pill = false,
	href,
	disabled = false,
}: ButtonProps) {
	const slots = defineSlots<{
		default?(): Element;
		leftIcon?(): Element;
		rightIcon?(): Element;
	}>();

	// One root element, so attributes the caller passes (class, aria-*, onClick, …)
	// fall through to it in every framework.
	return (
		<component
			is={href ? "a" : "button"}
			href={href}
			type={href ? undefined : "button"}
			disabled={href ? undefined : disabled}
			class={buttonClasses(variant, size, iconOnly, pill)}
		>
			{slots.leftIcon?.()}
			{slots.default?.()}
			{slots.rightIcon?.()}
		</component>
	);
}
