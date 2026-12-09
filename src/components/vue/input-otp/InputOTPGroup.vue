<script setup lang="ts">
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="flex items-center [&amp;>[data-otp-slot-wrapper]:not(:first-child):not(:last-child)_[data-otp-slot]]:rounded-none [&amp;>[data-otp-slot-wrapper]:first-child:not(:last-child)_[data-otp-slot]]:rounded-r-none [&amp;>[data-otp-slot-wrapper]:last-child:not(:first-child)_[data-otp-slot]]:rounded-l-none [&amp;>[data-otp-slot-wrapper]:not(:first-child)_[data-otp-slot]]:-ml-px"
    data-otp-group="true"
    role="group"
  >
    <slot />
  </div>
</template>
