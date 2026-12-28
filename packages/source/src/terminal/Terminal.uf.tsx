import { onMounted, useTemplateRef } from "@uxfront/unframework";
import CopyButton from "../copy-button/CopyButton.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { TerminalIcon } from "../icon/icons";
import { stick } from "../lib/stick";
import { parseAnsi, plainText } from "./ansi";

export interface TerminalProps {
	/** The command's output. ANSI colours show; other escape codes are dropped. */
	output: string;
	/** Shown in the header, such as the command that ran. */
	title?: string;
	/** The command is still running: a cursor blinks after the output. */
	streaming?: boolean;
	/** Shows a button that copies the output as plain text. */
	copyable?: boolean;
	/** The copy button's accessible name. */
	copyLabel?: string;
}

/**
 * A command's output, in ANSI colour. It scrolls to follow new output, until the reader scrolls
 * up. It's dark in both themes, as terminal colours expect.
 */
export default function Terminal({
	output,
	title = "Terminal",
	streaming = false,
	copyable = true,
	copyLabel = "Copy output",
}: TerminalProps) {
	const viewport = useTemplateRef<HTMLDivElement>();
	onMounted(() => stick(viewport.value));
	return (
		<div class="w-full overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950 text-neutral-100"
			data-slot="terminal"
			data-streaming={streaming ? "" : undefined}
		>
			<div class="flex min-h-10 items-center gap-2 border-b border-neutral-800 py-1 ps-3 pe-1.5 text-neutral-400">
				<HugeIcon icon={TerminalIcon} class="size-4 shrink-0" />
				<span class="min-w-0 flex-1 truncate font-mono text-xs">{title}</span>
				{copyable ? <CopyButton text={plainText(output)} label={copyLabel} /> : null}
			</div>
			<div
				ref={viewport}
				role="region"
				aria-label={title}
				tabindex="0"
				class="max-h-80 overflow-auto outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-400"
				data-slot="terminal-viewport"
			>
				<pre class="min-w-full p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]" aria-busy={streaming ? "true" : undefined}>
					{parseAnsi(output).map((span, index) => (
						<span key={index} class={span.classes}>{span.text}</span>
					))}
					{streaming ? (
						<span class="ms-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-neutral-100 motion-reduce:animate-none" aria-hidden="true" />
					) : null}
				</pre>
			</div>
		</div>
	);
}
