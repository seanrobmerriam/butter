<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarGroup } from "@butterui/vue";
</script>

<template>
  <AvatarGroup :max="3">
    <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
  </AvatarGroup>
</template>
