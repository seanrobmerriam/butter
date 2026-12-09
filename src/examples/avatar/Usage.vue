<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "@/components/vue";
</script>

<template>
  <Avatar>
    <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
</template>
