---
title: File Upload
description: "Picks files by browsing or by dragging them onto a dropzone, with validation and a preview list."
---

Files that don't match `accept` or exceed `maxSize` (bytes) are left out and reported through the `reject` event.

::example{name="file-upload/usage"}

Picks files (the `files` model) from its FileUploadInput, opened by a FileUploadTrigger or a click on the FileUploadDropzone, or dropped on the dropzone. Files that don't match `accept` or exceed `maxSize` are left out, listed as errors, and reported with `reject`.

## Import

:::frameworks

**React**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/react";
```

**Vue**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/react";

export function Example() {
  return (
    <FileUpload multiple accept="image/*" maxSize={5000000}>
      <FileUploadDropzone>
        <p>Drag images here, or</p>
        <FileUploadTrigger>Browse files</FileUploadTrigger>
      </FileUploadDropzone>
      <FileUploadInput name="photos" />
      <FileUploadPreview />
    </FileUpload>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/vue";
</script>

<template>
  <FileUpload multiple accept="image/*" :maxSize="5000000">
    <FileUploadDropzone>
      <p>Drag images here, or</p>
      <FileUploadTrigger>Browse files</FileUploadTrigger>
    </FileUploadDropzone>
    <FileUploadInput name="photos" />
    <FileUploadPreview />
  </FileUpload>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/svelte";
</script>

<FileUpload multiple accept="image/*" maxSize={5000000}>
  <FileUploadDropzone>
    <p>Drag images here, or</p>
    <FileUploadTrigger>Browse files</FileUploadTrigger>
  </FileUploadDropzone>
  <FileUploadInput name="photos" />
  <FileUploadPreview />
</FileUpload>
```

**Solid**

```tsx
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/solid";

export function Example() {
  return (
    <FileUpload multiple accept="image/*" maxSize={5000000}>
      <FileUploadDropzone>
        <p>Drag images here, or</p>
        <FileUploadTrigger>Browse files</FileUploadTrigger>
      </FileUploadDropzone>
      <FileUploadInput name="photos" />
      <FileUploadPreview />
    </FileUpload>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <FileUpload multiple accept="image/*" maxSize={5000000}>
      <FileUploadDropzone>
        <p>Drag images here, or</p>
        <FileUploadTrigger>Browse files</FileUploadTrigger>
      </FileUploadDropzone>
      <FileUploadInput name="photos" />
      <FileUploadPreview />
    </FileUpload>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger],
  template: `
    <uf-file-upload [multiple]="true" accept="image/*" [maxSize]="5000000">
      <uf-file-upload-dropzone>
        <p>Drag images here, or</p>
        <uf-file-upload-trigger>Browse files</uf-file-upload-trigger>
      </uf-file-upload-dropzone>
      <uf-file-upload-input name="photos" />
      <uf-file-upload-preview />
    </uf-file-upload>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/astro";
---

<FileUpload multiple accept="image/*" maxSize={5000000}>
  <FileUploadDropzone>
    <p>Drag images here, or</p>
    <FileUploadTrigger>Browse files</FileUploadTrigger>
  </FileUploadDropzone>
  <FileUploadInput name="photos" />
  <FileUploadPreview />
</FileUpload>
```

:::

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### FileUpload

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | Allows more than one file. |
| `accept` | `string` | `""` | Accepted types: extensions (`.png`), wildcards (`image/*`) or exact types, comma-separated. |
| `maxSize` | `number` | `0` | Maximum file size in bytes. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `files` | `File[]` | `onFilesChange` | The accepted files. |

#### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `reject` | `onReject` | `string[]` | Fires with a message for each file that failed `accept` or `maxSize`. |

Angular selector: `<uf-file-upload>`

### FileUploadDropzone

Angular selector: `<uf-file-upload-dropzone>`

### FileUploadInput

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | The form field name the value is submitted under. |

Takes no children.

Angular selector: `<uf-file-upload-input>`

### FileUploadPreview

Takes no children.

Angular selector: `<uf-file-upload-preview>`

### FileUploadTrigger

Angular selector: `<uf-file-upload-trigger>`
