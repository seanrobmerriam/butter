---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Add components for AI chat and agent interfaces: ChainOfThought, Chat, Checkpoint, Confirmation, Context, FileTree, InlineCitation, Message, ModelSelector, Plan, PromptInput, Queue, Reasoning, Sources, StackTrace, Subagent, Suggestion, Task, Terminal, TestResults and Tool, plus the CopyButton some of them use.

Tree can select an item (`selectable` and the `selected` model), Combobox takes `side`, CollapsibleTrigger takes `unstyled`, and HoverCard takes `inline` so it can sit in a paragraph.

Two fixes. Some of Tree's and other components' styles went missing in Svelte and Astro, because Tailwind couldn't read classes that contain `&`. In Angular, Tree's `node` template now gets the item and its state.
