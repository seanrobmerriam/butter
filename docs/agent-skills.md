---
title: Agent Skills
description: Give a coding assistant project-specific instructions for working with Butter UI.
---

## Write a project skill

Include your framework, import path and styling conventions. Link the relevant component reference so the assistant can check the supported props before editing.

For a Vue project with the folder structure from [Installation](/docs/installation/), start with these instructions.

```text
Use Vue 3 with TypeScript and script setup.
Import Button from ./button/Button.vue in src/App.vue.
Use the outline variant for secondary actions.
Use href for links and a click handler for actions.
Test keyboard focus and both color themes.
```

## Check the result

Compare the rendered controls with the [Button examples](/docs/components/button/). Check that links navigate and buttons respond to keyboard activation.
