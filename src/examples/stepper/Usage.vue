<script setup lang="ts">
import { Stepper, StepperDescription, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from "@/components/vue";
</script>

<template>
  <Stepper linear>
    <StepperItem :step="0">
      <StepperTrigger>
        <StepperTitle>Account</StepperTitle>
        <StepperDescription>Create your login</StepperDescription>
      </StepperTrigger>
    </StepperItem>
    <StepperSeparator :step="0" />
    <StepperItem :step="1">
      <StepperTrigger>
        <StepperTitle>Profile</StepperTitle>
        <StepperDescription>Tell us about you</StepperDescription>
      </StepperTrigger>
    </StepperItem>
    <StepperSeparator :step="1" />
    <StepperItem :step="2">
      <StepperTrigger><StepperTitle>Done</StepperTitle></StepperTrigger>
    </StepperItem>
  </Stepper>
</template>
