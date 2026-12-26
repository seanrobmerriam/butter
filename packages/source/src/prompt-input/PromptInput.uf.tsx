import { computed, defineEmits, defineModel, defineSlots, nextTick, onMounted, ref, useTemplateRef, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";
import { droppedFiles, inputFiles, mergeFiles, validateFiles } from "../file-upload/files";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowUp02Icon, Attachment01Icon, Cancel01Icon, File01Icon, Loading03Icon, StopIcon } from "../icon/icons";
import { cancelDefault } from "../lib/dom";
import { attachmentClasses, attachmentRemoveClasses, sendsOn, type PromptInputStatus } from "./prompt";

export interface PromptInputProps {
	/** `submitted` while a sent message waits for its reply, `streaming` while the reply arrives: the send button becomes a stop button. */
	status?: PromptInputStatus;
	placeholder?: string;
	/** The text field's accessible name. */
	label?: string;
	disabled?: boolean;
	/** Lets people attach files with a button, by pasting, or by dropping them on the prompt. */
	attachments?: boolean;
	/** The file types to take, as in FileUpload: `image/*,.pdf`. */
	accept?: string;
	/** The largest file to take, in bytes. */
	maxSize?: number;
	sendLabel?: string;
	stopLabel?: string;
	attachLabel?: string;
}

/**
 * Where people write to a model (`v-model:value`). Enter sends and Shift+Enter starts a new line;
 * it grows with the text. Sending emits `send` with the text, then empties the text and the
 * attached files (`v-model:files`), so read those in the handler. Put a
 * ModelSelector or other controls in the `tools` slot.
 */
export default function PromptInput({
	status = "ready",
	placeholder = "Ask anything…",
	label = "Message",
	disabled = false,
	attachments = false,
	accept = "",
	maxSize = 0,
	sendLabel = "Send",
	stopLabel = "Stop",
	attachLabel = "Attach files",
}: PromptInputProps) {
	const slots = defineSlots<{ tools?(): Element }>();
	const emit = defineEmits<{ send: [text: string]; stop: [] }>();
	const value = defineModel<string>("value", { default: "" });
	/** The attached files. */
	const files = defineModel<File[]>("files", { default: [] });
	const errors = ref<string[]>([]);
	const picker = useTemplateRef<HTMLInputElement>();
	const field = useTemplateRef<HTMLTextAreaElement>();
	const busy = computed(() => status === "submitted" || status === "streaming");
	const empty = computed(() => value.value.trim() === "" && files.value.length === 0);

	function add(incoming: FileList | null) {
		if (!attachments || disabled || !incoming || incoming.length === 0) return;
		const { valid, rejected } = validateFiles(incoming, accept, maxSize);
		files.value = mergeFiles(files.value, valid, true);
		errors.value = rejected.map((rejection) => rejection.message);
	}

	function pick(event: Event) {
		add(inputFiles(event.target));
		// So picking the same file again, after removing it, is still a change.
		if (picker.value) picker.value.value = "";
	}

	function remove(index: number) {
		files.value = files.value.filter((_, i) => i !== index);
		field.value?.focus();
	}

	async function send() {
		if (disabled || busy.value || empty.value) return;
		// The handler runs first, while the files are still there to read.
		emit("send", value.value);
		value.value = "";
		files.value = [];
		errors.value = [];
		await nextTick();
		field.value?.focus();
	}

	// A native listener, since only the native event says whether an input method is composing.
	function onKeydown(event: KeyboardEvent) {
		if (!sendsOn(event)) return;
		cancelDefault(event);
		send();
	}
	onMounted(() => field.value?.addEventListener("keydown", onKeydown));

	return (
		<form
			class={[
				"flex w-full flex-col rounded-xl border border-input bg-background transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none",
				"has-[textarea:focus]:border-ring has-[textarea:focus]:ring-[3px] has-[textarea:focus]:ring-ring/30",
				disabled ? "opacity-50" : null,
			]}
			data-slot="prompt-input"
			data-status={status}
			data-disabled={disabled ? "true" : undefined}
			data-attachments={attachments ? "true" : undefined}
			data-accept={accept || undefined}
			data-max-size={maxSize > 0 ? maxSize : undefined}
			onSubmit={(event) => {
				event.preventDefault();
				send();
			}}
			onDragover={(event) => {
				if (event.dataTransfer?.types.includes("Files")) event.preventDefault();
			}}
			onDrop={(event) => {
				if (event.dataTransfer?.types.includes("Files")) event.preventDefault();
				add(droppedFiles(event.dataTransfer));
			}}
		>
			<ul class="flex flex-wrap gap-2 px-3 pt-3 empty:hidden" data-slot="prompt-input-files">
				{files.value.map((file, index) => (
					<li key={`${file.name}-${file.size}-${file.lastModified}`} class={attachmentClasses}>
						<HugeIcon icon={File01Icon} class="size-3.5 shrink-0 text-muted-foreground" />
						<span class="truncate">{file.name}</span>
						<button type="button" class={attachmentRemoveClasses} aria-label={`Remove ${file.name}`} onClick={() => remove(index)}>
							<HugeIcon icon={Cancel01Icon} class="size-3" />
						</button>
					</li>
				))}
			</ul>
			<textarea
				ref={field}
				rows="1"
				class="field-sizing-content max-h-48 min-h-11 w-full resize-none bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
				placeholder={placeholder}
				aria-label={label}
				disabled={disabled}
				data-slot="prompt-input-field"
				v-model={value.value}
				onPaste={(event) => {
					// A copy from a document holds a picture of the text too: that one pastes as text.
					if (event.clipboardData?.types.includes("Files") && !event.clipboardData.types.includes("text/plain")) event.preventDefault();
					if (!event.clipboardData?.types.includes("text/plain")) add(droppedFiles(event.clipboardData));
				}}
			/>
			<div class="flex items-center gap-1 p-2 pt-0">
				{attachments ? (
					<>
						<input
							ref={picker}
							type="file"
							multiple
							accept={accept || undefined}
							disabled={disabled}
							class="hidden"
							data-slot="prompt-input-picker"
							onChange={(event) => pick(event)}
						/>
						<button
							type="button"
							class={buttonClasses("ghost", "sm", true)}
							aria-label={attachLabel}
							title={attachLabel}
							disabled={disabled}
							data-slot="prompt-input-attach"
							onClick={() => picker.value?.click()}
						>
							<HugeIcon icon={Attachment01Icon} />
						</button>
					</>
				) : null}
				<div class="flex min-w-0 flex-1 items-center gap-1" data-slot="prompt-input-tools">{slots.tools?.()}</div>
				<button
					type="button"
					class={["in-[[data-slot=prompt-input]:not([data-status=streaming])]:hidden", buttonClasses("default", "sm", true)]}
					aria-label={stopLabel}
					title={stopLabel}
					data-slot="prompt-input-stop"
					onClick={() => emit("stop")}
				>
					<HugeIcon icon={StopIcon} />
				</button>
				<button
					type="submit"
					class={["group/send in-[[data-slot=prompt-input][data-status=streaming]]:hidden", buttonClasses("default", "sm", true)]}
					aria-label={sendLabel}
					title={sendLabel}
					disabled={disabled || busy.value || empty.value}
					data-slot="prompt-input-send"
				>
					<HugeIcon icon={ArrowUp02Icon} class="in-[[data-slot=prompt-input][data-status=submitted]]:hidden" />
					<HugeIcon
						icon={Loading03Icon}
						class="animate-spin in-[[data-slot=prompt-input]:not([data-status=submitted])]:hidden motion-reduce:animate-none"
					/>
				</button>
			</div>
			<div role="alert" class="px-4 pb-3 text-xs text-destructive-foreground empty:hidden" data-slot="prompt-input-errors">
				{errors.value.map((message, index) => (
					<p key={index}>{message}</p>
				))}
			</div>
		</form>
	);
}
