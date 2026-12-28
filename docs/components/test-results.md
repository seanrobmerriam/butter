---
title: Test Results
description: "A test run: how many passed and failed, and each test by suite."
---

The suites are data. A test's `status` is `passed`, `failed`, `skipped` or `running`, its `duration` is in milliseconds, and `error` says why it failed. A suite with a failure starts open.

::example{name="test-results/usage"}

A test run: how many tests passed, failed and were skipped, then each suite. A suite with a failure starts open.

## Import

:::frameworks

**React**

```ts
import { TestResults } from "@butterui/react";
```

**Vue**

```ts
import { TestResults } from "@butterui/vue";
```

**Svelte**

```ts
import { TestResults } from "@butterui/svelte";
```

**Solid**

```ts
import { TestResults } from "@butterui/solid";
```

**Qwik**

```ts
import { TestResults } from "@butterui/qwik";
```

**Angular**

```ts
import { TestResults } from "@butterui/angular";
```

**Astro**

```ts
import { TestResults } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { TestResults } from "@butterui/react";

const suites = [
  {
    name: "cart.test.ts",
    tests: [
      { name: "adds an item", status: "passed", duration: 12 },
      {
        name: "applies a discount",
        status: "failed",
        duration: 31,
        error: "Expected: 18.00\nReceived: 20.00",
      },
      { name: "keeps the cart after a reload", status: "skipped" },
    ],
  },
  {
    name: "checkout.test.ts",
    tests: [
      { name: "charges the card once", status: "passed", duration: 840 },
      { name: "sends a receipt", status: "passed", duration: 410 },
    ],
  },
];

export function Example() {
  return (
    <TestResults suites={suites} className="max-w-lg" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { TestResults } from "@butterui/vue";

const suites = [
  {
    name: "cart.test.ts",
    tests: [
      { name: "adds an item", status: "passed", duration: 12 },
      {
        name: "applies a discount",
        status: "failed",
        duration: 31,
        error: "Expected: 18.00\nReceived: 20.00",
      },
      { name: "keeps the cart after a reload", status: "skipped" },
    ],
  },
  {
    name: "checkout.test.ts",
    tests: [
      { name: "charges the card once", status: "passed", duration: 840 },
      { name: "sends a receipt", status: "passed", duration: 410 },
    ],
  },
];
</script>

<template>
  <TestResults :suites="suites" class="max-w-lg" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { TestResults } from "@butterui/svelte";

  const suites = [
    {
      name: "cart.test.ts",
      tests: [
        { name: "adds an item", status: "passed", duration: 12 },
        {
          name: "applies a discount",
          status: "failed",
          duration: 31,
          error: "Expected: 18.00\nReceived: 20.00",
        },
        { name: "keeps the cart after a reload", status: "skipped" },
      ],
    },
    {
      name: "checkout.test.ts",
      tests: [
        { name: "charges the card once", status: "passed", duration: 840 },
        { name: "sends a receipt", status: "passed", duration: 410 },
      ],
    },
  ];
</script>

<TestResults suites={suites} class="max-w-lg" />
```

**Solid**

```tsx
import { TestResults } from "@butterui/solid";

const suites = [
  {
    name: "cart.test.ts",
    tests: [
      { name: "adds an item", status: "passed", duration: 12 },
      {
        name: "applies a discount",
        status: "failed",
        duration: 31,
        error: "Expected: 18.00\nReceived: 20.00",
      },
      { name: "keeps the cart after a reload", status: "skipped" },
    ],
  },
  {
    name: "checkout.test.ts",
    tests: [
      { name: "charges the card once", status: "passed", duration: 840 },
      { name: "sends a receipt", status: "passed", duration: 410 },
    ],
  },
];

export function Example() {
  return (
    <TestResults suites={suites} class="max-w-lg" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { TestResults } from "@butterui/qwik";

const suites = [
  {
    name: "cart.test.ts",
    tests: [
      { name: "adds an item", status: "passed", duration: 12 },
      {
        name: "applies a discount",
        status: "failed",
        duration: 31,
        error: "Expected: 18.00\nReceived: 20.00",
      },
      { name: "keeps the cart after a reload", status: "skipped" },
    ],
  },
  {
    name: "checkout.test.ts",
    tests: [
      { name: "charges the card once", status: "passed", duration: 840 },
      { name: "sends a receipt", status: "passed", duration: 410 },
    ],
  },
];

export const Example = component$(() => {
  return (
    <TestResults suites={suites} class="max-w-lg" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { TestResults } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [TestResults],
  template: `
    <uf-test-results [suites]="suites" class="max-w-lg" />
  `,
})
export class Example {
  protected readonly suites = [
    {
      name: "cart.test.ts",
      tests: [
        { name: "adds an item", status: "passed", duration: 12 },
        {
          name: "applies a discount",
          status: "failed",
          duration: 31,
          error: "Expected: 18.00\nReceived: 20.00",
        },
        { name: "keeps the cart after a reload", status: "skipped" },
      ],
    },
    {
      name: "checkout.test.ts",
      tests: [
        { name: "charges the card once", status: "passed", duration: 840 },
        { name: "sends a receipt", status: "passed", duration: 410 },
      ],
    },
  ];
}
```

**Astro**

```astro
---
import { TestResults } from "@butterui/astro";

const suites = [
  {
    name: "cart.test.ts",
    tests: [
      { name: "adds an item", status: "passed", duration: 12 },
      {
        name: "applies a discount",
        status: "failed",
        duration: 31,
        error: "Expected: 18.00\nReceived: 20.00",
      },
      { name: "keeps the cart after a reload", status: "skipped" },
    ],
  },
  {
    name: "checkout.test.ts",
    tests: [
      { name: "charges the card once", status: "passed", duration: 840 },
      { name: "sends a receipt", status: "passed", duration: 410 },
    ],
  },
];
---

<TestResults suites={suites} class="max-w-lg" />
```

:::

`passedLabel`, `failedLabel`, `skippedLabel` and `runningLabel` replace the words in the summary, for other languages.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="test-results"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `suites` * | `TestSuite[]` | — | The suites, each with its tests. |
| `title` | `string` | `"Test results"` | The heading, and the results' accessible name. |
| `passedLabel` | `string` | `"passed"` | The word after the number of passed tests. |
| `failedLabel` | `string` | `"failed"` | The word after the number of failed tests. |
| `skippedLabel` | `string` | `"skipped"` | The word after the number of skipped tests. |
| `runningLabel` | `string` | `"running"` | The word after the number of running tests. |

\* Required.

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"test-results"` | Names the part, on its root element. |

Inside it:

- `[data-slot="test-suite"]`: Each suite, with `data-status` (`passed`, `failed`, `skipped` or `running`).
- `[data-slot="test-case"]`: Each test, with `data-status` too.

Angular selector: `<uf-test-results>`

### Types

```ts
export interface TestSuite {
  /** The suite's name or file. */
  name: string;
  tests: TestCase[];
}

export interface TestCase {
  name: string;
  status: TestStatus;
  /** How long it took, in milliseconds. */
  duration?: number;
  /** Why it failed. */
  error?: string;
}

export type TestStatus = "passed" | "failed" | "skipped" | "running";
```
