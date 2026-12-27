---
title: Customization
description: Change how a component looks and behaves in your page.
---

## Choose a variant

Use props for changes the component already supports. These two buttons share the same implementation.

:::frameworks

**React**

```tsx
<Button size="sm" variant="outline">Cancel</Button>
<Button size="sm">Save changes</Button>
```

**Vue**

```vue
<Button size="sm" variant="outline">Cancel</Button>
<Button size="sm">Save changes</Button>
```

**Svelte**

```svelte
<Button size="sm" variant="outline">Cancel</Button>
<Button size="sm">Save changes</Button>
```

**Solid**

```tsx
<Button size="sm" variant="outline">Cancel</Button>
<Button size="sm">Save changes</Button>
```

**Qwik**

```tsx
<Button size="sm" variant="outline">Cancel</Button>
<Button size="sm">Save changes</Button>
```

**Angular**

```html
<uf-button size="sm" variant="outline">Cancel</uf-button>
<uf-button size="sm">Save changes</uf-button>
```

**Astro**

```astro
<Button size="sm" variant="outline">Cancel</Button>
<Button size="sm">Save changes</Button>
```

:::

See [Button](/docs/components/button/) for all sizes and variants.

## Control state

When two controls need to stay in sync, keep their shared state in the parent. The trip planner on the homepage binds both ends of a [calendar range](/docs/components/calendar/) and displays those dates in a card.

:::frameworks

**React**

```tsx
<Calendar mode="range" from={start} onFromChange={setStart} to={end} onToChange={setEnd} />
```

**Vue**

```vue
<Calendar mode="range" v-model:from="start" v-model:to="end" />
```

**Svelte**

```svelte
<Calendar mode="range" bind:from={start} bind:to={end} />
```

**Solid**

```tsx
<Calendar mode="range" from={start()} onFromChange={setStart} to={end()} onToChange={setEnd} />
```

**Qwik**

```tsx
<Calendar
  mode="range"
  from={start.value}
  onFromChange$={(value) => (start.value = value)}
  to={end.value}
  onToChange$={(value) => (end.value = value)}
/>
```

**Angular**

```html
<uf-calendar mode="range" [(from)]="start" [(to)]="end" />
```

**Astro**

```astro
<Calendar mode="range" from={start} to={end} />
```

This only sets the starting dates. To keep them in sync with other parts of the page, use another framework's Calendar in an [island](/docs/framework-conventions/#astro).

:::

See [Models](/docs/framework-conventions/#models) for the equivalent syntax in your framework.

## Change a default

Every component takes a `class` prop (`className` in React) whose classes are added to the ones it already has. Use it for spacing, width and other one-off changes.

:::frameworks

**React**

```tsx
<Button className="w-full">Save changes</Button>
```

**Vue**

```vue
<Button class="w-full">Save changes</Button>
```

**Svelte**

```svelte
<Button class="w-full">Save changes</Button>
```

**Solid**

```tsx
<Button class="w-full">Save changes</Button>
```

**Qwik**

```tsx
<Button class="w-full">Save changes</Button>
```

**Angular**

```html
<uf-button class="w-full">Save changes</uf-button>
```

**Astro**

```astro
<Button class="w-full">Save changes</Button>
```

:::

Butter UI doesn't merge conflicting Tailwind classes, so to replace a class the component sets, such as its background, mark yours important with Tailwind's `!` suffix: `class="bg-sky-600!"`. For colors shared across components, change the [theme tokens](/docs/styling/) instead. To restyle every instance of a part, or one variant or state of it, select its [data attributes](/docs/styling/#style-with-data-attributes).

To change a component's built-in styles everywhere, you can own its source: the [home page](/#start) offers Button's Vue files to download. Copied files don't get updates from new releases.
