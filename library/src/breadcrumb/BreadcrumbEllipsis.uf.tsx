import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { MoreHorizontalIcon } from "../icon/icons";

export default function BreadcrumbEllipsis() {
	return (
		<span role="presentation" aria-hidden="true" class="flex size-9 items-center justify-center">
			<HugeIcon icon={MoreHorizontalIcon} class="size-4" />
			<span class="sr-only">More</span>
		</span>
	);
}
