<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@butterui/vue";
</script>

<template>
  <AvatarGroup :max="3" size="lg">
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
    <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>TB</AvatarFallback></Avatar>
  </AvatarGroup>
</template>
