<script setup lang="ts">
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@butterui/vue";
</script>

<template>
  <InputOTP :maxLength="4" invalid defaultValue="1234">
    <InputOTPGroup>
      <InputOTPSlot :index="0" />
      <InputOTPSlot :index="1" />
      <InputOTPSlot :index="2" />
      <InputOTPSlot :index="3" />
    </InputOTPGroup>
  </InputOTP>
</template>
