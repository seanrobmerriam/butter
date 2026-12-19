<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-4">
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarImage src="/examples/missing.png" alt="Grace Hopper" />
      <AvatarFallback>GH</AvatarFallback>
    </Avatar>
  </div>
</template>
