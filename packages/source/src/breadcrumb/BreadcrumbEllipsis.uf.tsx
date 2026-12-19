import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { MoreHorizontalIcon } from "../icon/icons";

export interface BreadcrumbEllipsisProps {
	/** Read by screen readers in place of the hidden items. */
	label?: string;
}

/** Stands in for collapsed items. Put it inside a menu trigger to reveal them. */
export default function BreadcrumbEllipsis({ label = "More" }: BreadcrumbEllipsisProps) {
	return (
		<span class="flex size-5 items-center justify-center" data-slot="breadcrumb-ellipsis">
			<HugeIcon icon={MoreHorizontalIcon} class="size-4" />
			<span class="sr-only">{label}</span>
		</span>
	);
}
