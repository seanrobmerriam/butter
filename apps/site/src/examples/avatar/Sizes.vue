<script setup lang="ts">
import { Avatar, AvatarFallback } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-4">
    <Avatar size="xs"><AvatarFallback>XS</AvatarFallback></Avatar>
    <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
    <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
    <Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>
  </div>
</template>
