<script setup lang="ts">
import { Task, TaskFile, TaskItem } from "@butterui/vue";
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-4">
    <Task title="Find where sessions are stored" status="complete">
      <TaskItem>Searched for "session" in 214 files</TaskItem>
      <TaskItem>
        Read
        <TaskFile name="src/session.ts" />
        and
        <TaskFile name="src/server.ts" />
      </TaskItem>
    </Task>
    <Task title="Add the Redis store" status="running">
      <TaskItem>
        Writing
        <TaskFile name="src/redis.ts" />
      </TaskItem>
    </Task>
  </div>
</template>
