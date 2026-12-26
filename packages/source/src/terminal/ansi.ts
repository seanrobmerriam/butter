/** A run of terminal text in one style. */
export interface AnsiSpan {
	text: string;
	classes: string;
}

const colors: Record<number, string> = {
	30: "text-neutral-500",
	31: "text-red-400",
	32: "text-green-400",
	33: "text-yellow-300",
	34: "text-blue-400",
	35: "text-fuchsia-400",
	36: "text-cyan-300",
	37: "text-neutral-200",
	90: "text-neutral-400",
	91: "text-red-300",
	92: "text-green-300",
	93: "text-yellow-200",
	94: "text-blue-300",
	95: "text-fuchsia-300",
	96: "text-cyan-200",
	97: "text-white",
};

// CSI sequences (colours, cursor moves), OSC sequences (titles, links), and lone two-byte escapes.
const ESCAPE = /\u001b(?:\[([0-?]*)[ -/]*([@-~])|\][^\u0007\u001b]*(?:\u0007|\u001b\\)|[@-Z\\-_])/g;

/** Each line as a terminal leaves it: a lone carriage return goes back and overwrites the line. */
function settle(text: string): string {
	return text
		.replace(/\r+\n/g, "\n")
		.split("\n")
		.map((line) => line.slice(line.lastIndexOf("\r", line.length - 2) + 1).replace(/\r$/, ""))
		.join("\n");
}

/**
 * Terminal output as styled spans. Reads the sixteen ANSI text colours, bold, dim, italic and
 * underline; drops every other escape sequence.
 */
export function parseAnsi(output: string): AnsiSpan[] {
	const text = settle(output);
	const spans: AnsiSpan[] = [];
	let color = "";
	let styles = new Set<string>();
	let from = 0;
	const push = (to: number) => {
		if (to > from) spans.push({ text: text.slice(from, to), classes: [color, ...styles].filter(Boolean).join(" ") });
	};
	for (const match of text.matchAll(ESCAPE)) {
		push(match.index);
		from = match.index + match[0].length;
		if (match[2] !== "m") continue;
		const codes = (match[1] || "0").split(/[;:]/).map(Number);
		for (let i = 0; i < codes.length; i += 1) {
			const code = codes[i] ?? 0;
			if (code === 0) {
				color = "";
				styles = new Set();
			} else if (code === 1) styles.add("font-bold");
			else if (code === 2) styles.add("opacity-70");
			else if (code === 3) styles.add("italic");
			else if (code === 4) styles.add("underline");
			else if (code === 22) {
				styles.delete("font-bold");
				styles.delete("opacity-70");
			} else if (code === 23) styles.delete("italic");
			else if (code === 24) styles.delete("underline");
			else if (code === 39) color = "";
			// 256-colour and RGB codes carry their colour in the numbers after them.
			else if (code === 38 || code === 48) i += codes[i + 1] === 5 ? 2 : 4;
			else color = colors[code] ?? color;
		}
	}
	push(text.length);
	return spans;
}

/** Terminal output without its escape sequences, for copying. */
export function plainText(output: string): string {
	return settle(output).replace(ESCAPE, "");
}
