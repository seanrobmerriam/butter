<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/vue";
</script>

<template>
  <Tabs defaultValue="general" orientation="vertical">
    <TabsList>
      <TabsTrigger value="general">General</TabsTrigger>
      <TabsTrigger value="security">Security</TabsTrigger>
      <TabsTrigger value="notifications">Notifications</TabsTrigger>
    </TabsList>
    <TabsContent value="general">Language, time zone and theme.</TabsContent>
    <TabsContent value="security">Password and two-step sign-in.</TabsContent>
    <TabsContent value="notifications">Email and push alerts.</TabsContent>
  </Tabs>
</template>
