import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { MoreHorizontalIcon } from "../icon/icons";
import { ellipsisSizes } from "./pages";
import type { PaginationSize } from "./PaginationLink.uf.tsx";

export interface PaginationEllipsisProps {
	size?: PaginationSize;
	/** Read by screen readers in place of the skipped pages. */
	label?: string;
}

export default function PaginationEllipsis({ size = "default", label = "More pages" }: PaginationEllipsisProps) {
	return (
		<span class={["flex items-center justify-center", ellipsisSizes[size]]} data-slot="pagination-ellipsis" data-size={size}>
			<HugeIcon icon={MoreHorizontalIcon} />
			<span class="sr-only">{label}</span>
		</span>
	);
}
