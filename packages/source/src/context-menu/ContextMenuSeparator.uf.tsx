import { separatorBase } from "../lib/menu-styles";

export default function ContextMenuSeparator() {
	return <div class={separatorBase} role="separator" data-slot="context-menu-separator" />;
}
