<script setup lang="ts">
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/vue";
</script>

<template>
  <InputOTP :maxLength="6" pattern="alphanumeric">
    <InputOTPGroup>
      <InputOTPSlot :index="0" />
      <InputOTPSlot :index="1" />
      <InputOTPSlot :index="2" />
      <InputOTPSlot :index="3" />
      <InputOTPSlot :index="4" />
      <InputOTPSlot :index="5" />
    </InputOTPGroup>
  </InputOTP>
</template>
