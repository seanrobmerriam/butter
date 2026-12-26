export interface StackFrame {
	/** The function's name, or empty for an anonymous one. */
	name: string;
	file: string;
	line: string;
	column: string;
	/** Whether it's in a dependency or the runtime, rather than the app's own code. */
	external: boolean;
}

export interface ParsedTrace {
	/** The error's type, such as `TypeError`. */
	type: string;
	message: string;
	frames: StackFrame[];
}

function frame(name: string, location: string): StackFrame {
	const place = /^(.*?)(?::(\d+))?(?::(\d+))?$/.exec(location);
	const file = place?.[1] ?? location;
	return {
		name,
		file,
		line: place?.[2] ?? "",
		column: place?.[3] ?? "",
		external: /(^|[\\/])node_modules[\\/]|^node:|^internal[\\/]|^native$|^<anonymous>$/.test(file),
	};
}

/** Reads a JavaScript stack trace, as Chrome and Node write it (`at fn (file:1:2)`) or Firefox and Safari (`fn@file:1:2`). */
export function parseTrace(trace: string): ParsedTrace {
	const heading: string[] = [];
	const frames: StackFrame[] = [];
	for (const line of trace.split("\n")) {
		const text = line.trim();
		const at = /^at (?:(.+?) \((.+)\)|(.+))$/.exec(text);
		const gecko = /^([^\s@]*)@(\S+:\d+(?::\d+)?)$/.exec(text);
		if (at) frames.push(frame(at[1] ?? "", at[2] ?? (at[3] ?? "").replace(/^async /, "")));
		else if (gecko) frames.push(frame(gecko[1] ?? "", gecko[2] ?? ""));
		else if (frames.length === 0 && text) heading.push(text);
	}
	const head = heading.join("\n");
	const named = /^(?:Uncaught )?(?:\(in promise\) )?([\w$.]*(?:Error|Exception|Warning)[\w$]*)(?: \[\w+\])?(?::\s*([\s\S]*))?$/.exec(head);
	return { type: named?.[1] ?? "Error", message: named ? (named[2] ?? "") : head, frames };
}

/** Where a frame is, as `file:line:column`. */
export function frameLocation(at: StackFrame): string {
	return [at.file, at.line, at.column].filter(Boolean).join(":");
}

/** A link to a frame's file from a pattern such as `vscode://file/{file}:{line}:{column}`. */
export function frameLink(pattern: string | undefined, at: StackFrame): string | undefined {
	if (!pattern || at.external) return undefined;
	return pattern
		.replaceAll("{file}", () => encodeURI(at.file.replace(/^file:\/\//, "")))
		.replaceAll("{line}", at.line || "1")
		.replaceAll("{column}", at.column || "1");
}
