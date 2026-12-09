<script setup lang="ts">
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@/components/vue";
</script>

<template>
  <FieldGroup>
    <Field>
      <FieldLabel for="email" required>Email</FieldLabel>
      <Input id="email" type="email" name="email" />
      <FieldDescription>We never share your email.</FieldDescription>
    </Field>
    <Field invalid>
      <FieldLabel for="username">Username</FieldLabel>
      <Input id="username" name="username" />
      <FieldError>That username is taken.</FieldError>
    </Field>
  </FieldGroup>
</template>
