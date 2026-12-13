import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { MoreHorizontalIcon } from "../icon/icons";

export default function PaginationEllipsis() {
	return (
		<span class="flex size-9 items-center justify-center">
			<HugeIcon icon={MoreHorizontalIcon} class="size-4" />
			<span class="sr-only">More pages</span>
		</span>
	);
}
