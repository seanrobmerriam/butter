/** The button's text once the model is done: `label`, or how long it thought. */
export function reasoningLabel(label: string | undefined, seconds: number | undefined): string {
	if (label !== undefined) return label;
	if (seconds === undefined) return "Thoughts";
	const whole = Math.max(1, Math.round(seconds));
	if (whole < 60) return `Thought for ${whole} ${whole === 1 ? "second" : "seconds"}`;
	const rest = whole % 60;
	return `Thought for ${Math.floor(whole / 60)}m${rest > 0 ? ` ${rest}s` : ""}`;
}
