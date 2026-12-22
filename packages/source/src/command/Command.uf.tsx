import {
	computed,
	defineEmits,
	defineSlots,
	onMounted,
	provide,
	ref,
	useId,
	useTemplateRef,
	watch,
	type ComputedRef,
	type Element,
	type InjectionKey,
} from "@uxfront/unframework";
import { clickTarget, ownTarget } from "../lib/dom";
import { itemByValue, selectableItems, stepActive } from "./match";

export interface CommandState {
	/** What the CommandInput holds. */
	query: string;
	/** The highlighted item's value. */
	active: string;
	/** How many items match the query. */
	matches: number;
}

export const CommandStateKey: InjectionKey<ComputedRef<CommandState>> = Symbol("butterui.command.state");
export const CommandIdKey: InjectionKey<string> = Symbol("butterui.command.id");

const scope = "[data-command]";

/**
 * A searchable list of commands. Typing in its CommandInput filters the CommandItems; Up and
 * Down move the highlight, and Enter or a click picks the highlighted item, which emits `select`.
 */
export default function Command() {
	const slots = defineSlots<{ default?(): Element }>();
	const emit = defineEmits<{ select: [value: string] }>();
	const root = useTemplateRef<HTMLDivElement>();
	const query = ref("");
	const active = ref("");
	const matches = ref(0);
	const id = useId();
	const state = computed((): CommandState => ({ query: query.value, active: active.value, matches: matches.value }));

	provide(CommandStateKey, state);
	provide(CommandIdKey, id);

	// The items filter themselves; count the ones left, and highlight the first.
	function refresh() {
		const items = selectableItems(root.value);
		matches.value = items.length;
		if (!items.some((item) => item.dataset["value"] === active.value)) active.value = items[0]?.dataset["value"] ?? "";
	}
	onMounted(() => refresh());
	watch(query, () => refresh(), { flush: "post" });

	function onInput(event: Event) {
		const target = event.target;
		if (target instanceof HTMLInputElement && ownTarget(target, event.currentTarget, "[data-command-input]", scope)) {
			query.value = target.value;
		}
	}

	function onClick(event: MouseEvent) {
		const item = ownTarget(event.target, event.currentTarget, "[data-command-item]", scope);
		const value = item?.dataset["value"];
		if (value === undefined || item?.dataset["disabled"] === "true") return;
		active.value = value;
		emit("select", value);
	}

	function onPoint(target: EventTarget | null, self: EventTarget | null) {
		const value = ownTarget(target, self, "[data-command-item]", scope)?.dataset["value"];
		if (value !== undefined) active.value = value;
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			active.value = stepActive(root.value, active.value, event.key === "ArrowDown" ? 1 : -1) ?? active.value;
		} else if (event.key === "Enter") {
			clickTarget(itemByValue(root.value, active.value));
		}
	}

	return (
		<div
			ref={root}
			role="presentation"
			class="flex h-full w-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground"
			data-command
			data-slot="command"
			onInput={(event) => onInput(event)}
			onClick={(event) => onClick(event)}
			onMouseover={(event) => onPoint(event.target, event.currentTarget)}
			onFocusin={(event) => onPoint(event.target, event.currentTarget)}
			onKeydown={(event) => {
				if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter") event.preventDefault();
				onKeydown(event);
			}}
		>
			{slots.default?.()}
		</div>
	);
}
