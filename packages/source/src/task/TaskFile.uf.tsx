import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { File01Icon } from "../icon/icons";

export interface TaskFileProps {
	/** The file's name or path. */
	name: string;
	/** Links to the file. */
	href?: string;
}

/** A file named in a TaskItem. */
export default function TaskFile({ name, href }: TaskFileProps) {
	return (
		<component
			is={href ? "a" : "span"}
			href={href}
			class={[
				"mx-0.5 inline-flex max-w-full items-center gap-1 rounded-md border bg-secondary px-1.5 py-0.5 align-middle font-mono text-xs text-secondary-foreground",
				href ? "outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50" : null,
			]}
			data-slot="task-file"
		>
			<HugeIcon icon={File01Icon} class="size-3 shrink-0" />
			<span class="truncate">{name}</span>
		</component>
	);
}
