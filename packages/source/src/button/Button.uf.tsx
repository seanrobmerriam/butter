import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Loading03Icon } from "../icon/icons";

// The variant and size types live in ./styles, with the class tables.
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./styles";


export interface ButtonProps {
	variant?: ButtonVariant;
	size?: ButtonSize;
	iconOnly?: boolean;
	pill?: boolean;
	href?: string;
	disabled?: boolean;
	loading?: boolean;
}

export default function Button({
	variant = "default",
	size = "default",
	iconOnly = false,
	pill = false,
	href,
	disabled = false,
	loading = false,
}: ButtonProps) {
	const slots = defineSlots<{
		default?(): Element;
		leftIcon?(): Element;
		rightIcon?(): Element;
	}>();

	// One root element, so attributes the caller passes (class, aria-*, onClick, …)
	// fall through to it in every framework. A loading button is inactive too. A link
	// can't be disabled natively, so an inactive link loses its href, leaves the tab
	// order and is marked aria-disabled.
	return (
		<component
			is={href ? "a" : "button"}
			href={href && !(disabled || loading) ? href : undefined}
			type={href ? undefined : "button"}
			disabled={href ? undefined : disabled || loading}
			aria-disabled={href && (disabled || loading) ? "true" : undefined}
			tabindex={href && (disabled || loading) ? -1 : undefined}
			aria-busy={loading ? "true" : undefined}
			class={buttonClasses(variant, size, iconOnly, pill)}
			data-slot="button"
			data-variant={variant}
			data-size={size}
			data-disabled={disabled || loading ? "" : undefined}
			data-loading={loading ? "" : undefined}
			data-icon-only={iconOnly ? "" : undefined}
			data-pill={pill ? "" : undefined}
		>
			{loading ? (
				<HugeIcon icon={Loading03Icon} class="animate-spin" />
			) : (
				slots.leftIcon?.()
			)}
			{loading && iconOnly ? null : <>{slots.default?.()}</>}
			{slots.rightIcon?.()}
		</component>
	);
}
