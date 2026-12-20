export type StepState = "completed" | "active" | "upcoming";

/** A step's state relative to the active step. */
export function stepState(step: number, active: number): StepState {
	if (step < active) return "completed";
	return step === active ? "active" : "upcoming";
}

/** The label a step's trigger reads out. */
export function stepLabel(step: number, total: number, state: StepState): string {
	const of = total > 0 ? ` of ${total}` : "";
	const word = state === "active" ? "current" : state;
	return `Step ${step + 1}${of}, ${word}`;
}

/** Whether a step's trigger is locked: past the furthest step reached, in linear mode. */
export function isLocked(step: number, linear: boolean, reached: number): boolean {
	return linear && step > reached;
}
