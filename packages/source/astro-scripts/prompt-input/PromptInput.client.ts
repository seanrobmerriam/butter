// Browser behaviour for the Astro PromptInput, which renders on the server only: Enter sends,
// Shift+Enter starts a new line, and files can be picked, pasted or dropped, as in the other
// frameworks. Sending dispatches a `send` event with `{ text, files }` and empties the prompt; the
// stop button dispatches `stop`. A page script says where the reply stands by setting `data-status`
// on the form to `ready`, `submitted` or `streaming`. The build inlines this after every PromptInput.
import { mergeFiles, validateFiles } from "../../src/file-upload/files";
import { Cancel01Icon, File01Icon } from "../../src/icon/icons";
import { attachmentClasses, attachmentRemoveClasses, sendsOn } from "../../src/prompt-input/prompt";
import { icon } from "../shared/icon";
import { setUpEach } from "../shared/set-up";

setUpEach("prompt-input", (root) => {
	const part = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-slot="prompt-input-${name}"]`);
	const field = part<HTMLTextAreaElement>("field");
	const sendButton = part<HTMLButtonElement>("send");
	const picker = part<HTMLInputElement>("picker");
	const list = part("files");
	const errorBox = part("errors");
	if (!field) return;
	const disabled = root.dataset.disabled === "true";
	const attachments = root.dataset.attachments === "true";
	let files: File[] = [];

	const canSend = () =>
		!disabled && (root.dataset.status ?? "ready") === "ready" && (field.value.trim() !== "" || files.length > 0);
	const refresh = () => {
		if (sendButton) sendButton.disabled = !canSend();
	};

	function render(errors: string[] = []) {
		list?.replaceChildren(
			...files.map((file, index) => {
				const item = document.createElement("li");
				item.className = attachmentClasses;
				const name = document.createElement("span");
				name.className = "truncate";
				name.textContent = file.name;
				const remove = document.createElement("button");
				remove.type = "button";
				remove.className = attachmentRemoveClasses;
				remove.setAttribute("aria-label", `Remove ${file.name}`);
				remove.append(icon(Cancel01Icon, "size-3"));
				remove.addEventListener("click", () => {
					files = files.filter((_, i) => i !== index);
					render();
					field!.focus();
				});
				item.append(icon(File01Icon, "size-3.5 shrink-0 text-muted-foreground"), name, remove);
				return item;
			}),
		);
		errorBox?.replaceChildren(
			...errors.map((message) => {
				const line = document.createElement("p");
				line.textContent = message;
				return line;
			}),
		);
		refresh();
	}

	function add(incoming: FileList | null | undefined) {
		if (!attachments || disabled || !incoming || incoming.length === 0) return;
		const { valid, rejected } = validateFiles(incoming, root.dataset.accept ?? "", Number(root.dataset.maxSize ?? "0"));
		files = mergeFiles(files, valid, true);
		render(rejected.map((rejection) => rejection.message));
	}

	function send() {
		if (!canSend()) return;
		const detail = { text: field!.value, files };
		field!.value = "";
		files = [];
		render();
		root.dispatchEvent(new CustomEvent("send", { bubbles: true, detail }));
		field!.focus();
	}

	field.addEventListener("input", refresh);
	field.addEventListener("keydown", (event) => {
		if (!sendsOn(event)) return;
		event.preventDefault();
		send();
	});
	field.addEventListener("paste", (event) => {
		const types = event.clipboardData?.types ?? [];
		if (!types.includes("Files") || types.includes("text/plain")) return;
		event.preventDefault();
		add(event.clipboardData?.files);
	});
	root.addEventListener("submit", (event) => {
		event.preventDefault();
		send();
	});
	root.addEventListener("dragover", (event) => {
		if (event.dataTransfer?.types.includes("Files")) event.preventDefault();
	});
	root.addEventListener("drop", (event) => {
		if (!event.dataTransfer?.types.includes("Files")) return;
		event.preventDefault();
		add(event.dataTransfer.files);
	});
	part("attach")?.addEventListener("click", () => picker?.click());
	picker?.addEventListener("change", () => {
		add(picker.files);
		picker.value = "";
	});
	part("stop")?.addEventListener("click", () => root.dispatchEvent(new CustomEvent("stop", { bubbles: true })));
	new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ["data-status"] });
	refresh();
});
