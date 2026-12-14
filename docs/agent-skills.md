---
title: Agent Skills
description: Give a coding assistant project-specific instructions for working with Butter UI.
---

## Write a project skill

Include your framework, the Butter UI package you import from and your styling conventions. Link the relevant component reference so the assistant can check the supported props before editing.

For a Vue project set up as in [Installation](/docs/installation/), start with these instructions.

```text
Use Vue 3 with TypeScript and script setup.
Import Butter UI components by name from @butterui/vue, for example:
  import { Button } from "@butterui/vue";
Import icons from @hugeicons/core-free-icons and render them with HugeIcon.
Check a component's props, models, events and slots on its page at
https://butterui.cc/docs/components/<name>/ before using it.
Use the outline variant for secondary actions.
Use href for links and a click handler for actions.
Style with the theme tokens (bg-primary, text-muted-foreground) rather than raw colors.
Test keyboard focus and both color themes.
```

For another framework, replace the first line with your framework and setup, swap the package name, and see [Use](/docs/framework-conventions/) for how props, models and slots are spelled there.

## Check the result

Compare the rendered controls with the [Button examples](/docs/components/button/). Check that links navigate and buttons respond to keyboard activation.
