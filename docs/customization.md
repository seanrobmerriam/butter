---
title: Customization
description: Change how a component looks and behaves in your page.
---

## Choose a variant

Use props for changes the component already supports. These two buttons share the same implementation.

```vue
<Button size="sm" variant="outline">Cancel</Button>
<Button size="sm">Save changes</Button>
```

See [Button](/docs/components/button/) for all sizes and variants.

## Control state

When two controls need to stay in sync, keep their shared state in the parent. The trip planner on the homepage binds both ends of a [calendar range](/docs/components/calendar/) and displays those dates in a card.

```vue
<Calendar mode="range" v-model:from="start" v-model:to="end" />
```

See [Models](/docs/framework-conventions/#models) for the equivalent syntax in your framework.

## Change a default

Every component takes a `class` prop (`className` in React) whose classes are added to the ones it already has. Use it for spacing, width and other one-off changes.

```vue
<Button class="w-full">Save changes</Button>
```

Butter UI doesn't merge conflicting Tailwind classes, so to replace a class the component sets, such as its background, mark yours important with Tailwind's `!` suffix: `class="bg-sky-600!"`. For colors shared across components, change the [theme tokens](/docs/styling/) instead.

To change a component's built-in styles everywhere, you can own its source: the [home page](/#start) offers Button's Vue files to download. Copied files don't get updates from new releases.
