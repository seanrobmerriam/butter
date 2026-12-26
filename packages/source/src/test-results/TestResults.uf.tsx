import Collapsible from "../collapsible/Collapsible.uf.tsx";
import CollapsibleContent from "../collapsible/CollapsibleContent.uf.tsx";
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.uf.tsx";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown01Icon } from "../icon/icons";
import { chevronClasses, headerTriggerClasses, panelClasses } from "../lib/agent-styles";
import { statusClasses, statusIcon } from "../lib/status";
import { countTests, formatDuration, suiteStatus, testShare, testWorkStatus, totalDuration, type TestSuite } from "./results";

export interface TestResultsProps {
	/** The suites, each with its tests. */
	suites: TestSuite[];
	title?: string;
	passedLabel?: string;
	failedLabel?: string;
	skippedLabel?: string;
	runningLabel?: string;
}

/** A test run: how many tests passed, failed and were skipped, then each suite. A suite with a failure starts open. */
export default function TestResults({
	suites,
	title = "Test results",
	passedLabel = "passed",
	failedLabel = "failed",
	skippedLabel = "skipped",
	runningLabel = "running",
}: TestResultsProps) {
	return (
		<div role="group" aria-label={title} class={["overflow-hidden", panelClasses]} data-slot="test-results">
			<div class="flex flex-col gap-3 p-3">
				<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
					<span class="font-semibold">{title}</span>
					{countTests(suites, "failed") > 0 ? (
						<span class="text-destructive-foreground">{`${countTests(suites, "failed")} ${failedLabel}`}</span>
					) : null}
					{countTests(suites, "passed") > 0 ? (
						<span class="text-success-foreground">{`${countTests(suites, "passed")} ${passedLabel}`}</span>
					) : null}
					{countTests(suites, "skipped") > 0 ? (
						<span class="text-muted-foreground">{`${countTests(suites, "skipped")} ${skippedLabel}`}</span>
					) : null}
					{countTests(suites, "running") > 0 ? (
						<span class="text-muted-foreground">{`${countTests(suites, "running")} ${runningLabel}`}</span>
					) : null}
					{totalDuration(suites) !== undefined ? (
						<span class="ms-auto text-xs tabular-nums text-muted-foreground">{formatDuration(totalDuration(suites) ?? 0)}</span>
					) : null}
				</div>
				<div class="flex h-1.5 w-full overflow-hidden rounded-full bg-secondary" aria-hidden="true">
					<div class="bg-success-foreground" style={{ width: testShare(suites, "passed") }} />
					<div class="bg-destructive-foreground" style={{ width: testShare(suites, "failed") }} />
				</div>
			</div>
			{suites.map((suite) => (
				<div key={suite.name} class="border-t" data-slot="test-suite" data-status={suiteStatus(suite)}>
					<Collapsible defaultOpen={suiteStatus(suite) === "failed"}>
						<CollapsibleTrigger unstyled={true} class={headerTriggerClasses}>
							<HugeIcon icon={statusIcon(testWorkStatus(suiteStatus(suite)))} class={statusClasses(testWorkStatus(suiteStatus(suite)))} />
							<span class="truncate font-medium">{suite.name}</span>
							<span class="ms-auto shrink-0 text-xs tabular-nums text-muted-foreground">
								{`${countTests([suite], "passed")}/${suite.tests.length} ${passedLabel}`}
							</span>
							<HugeIcon icon={ArrowDown01Icon} class={chevronClasses} />
						</CollapsibleTrigger>
						<CollapsibleContent>
							<ul class="flex flex-col gap-1.5 px-3 pb-3 text-sm" aria-label={suite.name}>
								{suite.tests.map((test, index) => (
									<li key={index} class="flex items-start gap-2" data-slot="test-case" data-status={test.status}>
										<HugeIcon icon={statusIcon(testWorkStatus(test.status))} class={["mt-0.5", statusClasses(testWorkStatus(test.status))]} />
										<div class="flex min-w-0 flex-1 flex-col gap-1.5">
											<span class={test.status === "skipped" ? "text-muted-foreground" : undefined}>
												{test.name}
												<span class="sr-only">
													{` (${{ passed: passedLabel, failed: failedLabel, skipped: skippedLabel, running: runningLabel }[test.status]})`}
												</span>
											</span>
											{test.error ? (
												<pre class="max-h-48 overflow-auto rounded-md bg-destructive/10 p-2 font-mono text-xs whitespace-pre-wrap text-destructive-foreground [overflow-wrap:anywhere]">{test.error}</pre>
											) : null}
										</div>
										{test.duration !== undefined ? (
											<span class="shrink-0 text-xs leading-5 tabular-nums text-muted-foreground">{formatDuration(test.duration)}</span>
										) : null}
									</li>
								))}
							</ul>
						</CollapsibleContent>
					</Collapsible>
				</div>
			))}
		</div>
	);
}
