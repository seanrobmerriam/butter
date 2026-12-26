import type { WorkStatus } from "../lib/status";

export type TestStatus = "passed" | "failed" | "skipped" | "running";

export interface TestCase {
	name: string;
	status: TestStatus;
	/** How long it took, in milliseconds. */
	duration?: number;
	/** Why it failed. */
	error?: string;
}

export interface TestSuite {
	/** The suite's name or file. */
	name: string;
	tests: TestCase[];
}

/** How many of the suites' tests have this status, or how many there are. */
export function countTests(suites: TestSuite[], status?: TestStatus): number {
	return suites.reduce((sum, suite) => sum + suite.tests.filter((test) => !status || test.status === status).length, 0);
}

/** A share of all the tests, as a CSS width. */
export function testShare(suites: TestSuite[], status: TestStatus): string {
	return `${(countTests(suites, status) / Math.max(1, countTests(suites))) * 100}%`;
}

/** The suites' total time, or undefined when no test has one. */
export function totalDuration(suites: TestSuite[]): number | undefined {
	const times = suites.flatMap((suite) => suite.tests.flatMap((test) => (test.duration === undefined ? [] : [test.duration])));
	return times.length > 0 ? times.reduce((sum, time) => sum + time, 0) : undefined;
}

export function formatDuration(ms: number): string {
	if (ms < 1000) return `${Math.round(ms)} ms`;
	if (ms < 60_000) return `${(ms / 1000).toFixed(1)} s`;
	return `${Math.floor(ms / 60_000)}m ${Math.floor((ms % 60_000) / 1000)}s`;
}

export function testWorkStatus(status: TestStatus): WorkStatus {
	return status === "passed" ? "complete" : status === "failed" ? "error" : status === "running" ? "running" : "cancelled";
}

/** A suite's status: failed if any test did, then running, then passed if any did. */
export function suiteStatus(suite: TestSuite): TestStatus {
	return (["failed", "running", "passed"] as const).find((status) => suite.tests.some((test) => test.status === status)) ?? "skipped";
}
