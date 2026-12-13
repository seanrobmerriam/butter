<script setup lang="ts">
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@/components/vue";
</script>

<template>
  <Stepper>
    <StepperItem :step="0">
      <StepperTrigger>1</StepperTrigger>
      <div class="max-sm:hidden">
        <StepperTitle>Account</StepperTitle>
        <StepperDescription>Create your login</StepperDescription>
      </div>
    </StepperItem>
    <StepperSeparator :step="0" />
    <StepperItem :step="1">
      <StepperTrigger>2</StepperTrigger>
      <div class="max-sm:hidden">
        <StepperTitle>Profile</StepperTitle>
        <StepperDescription>Tell us about you</StepperDescription>
      </div>
    </StepperItem>
    <StepperSeparator :step="1" />
    <StepperItem :step="2">
      <StepperTrigger>3</StepperTrigger>
      <div class="max-sm:hidden">
        <StepperTitle>Finish</StepperTitle>
        <StepperDescription>Review and confirm</StepperDescription>
      </div>
    </StepperItem>
  </Stepper>
</template>
