<script setup lang="ts">
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@butterui/vue";
</script>

<template>
  <FieldGroup class="w-full max-w-sm">
    <Field>
      <FieldLabel required>Email</FieldLabel>
      <Input type="email" name="email" required />
      <FieldDescription>We never share your email.</FieldDescription>
    </Field>
    <Field invalid>
      <FieldLabel>Username</FieldLabel>
      <Input name="username" />
      <FieldError>That username is taken.</FieldError>
    </Field>
  </FieldGroup>
</template>
