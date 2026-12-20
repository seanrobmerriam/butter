<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@butterui/vue";
</script>

<template>
  <Tabs defaultValue="overview">
    <TabsList variant="line">
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="activity">Activity</TabsTrigger>
      <TabsTrigger value="settings">Settings</TabsTrigger>
    </TabsList>
    <TabsContent value="overview">A summary of the project.</TabsContent>
    <TabsContent value="activity">Recent changes and comments.</TabsContent>
    <TabsContent value="settings">Names, members and permissions.</TabsContent>
  </Tabs>
</template>
