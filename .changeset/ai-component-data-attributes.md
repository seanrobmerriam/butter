---
"@butterui/react": minor
---

The AI components now carry styling data attributes too: Suggestion, CheckpointTrigger and CopyButton mirror `variant` and `size`, ModelSelector mirrors `size`, Chat, ChainOfThought, Plan and Terminal mark `data-streaming`, MessageContent marks `data-loading`, MessageAction has `data-state` (`on` or `off`) when it has a `pressed` prop, and Confirmation marks `data-destructive` and `data-disabled`. Their component pages list every attribute.
