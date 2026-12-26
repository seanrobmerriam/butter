<script setup lang="ts">
import { Button, HugeIcon, Queue, QueueItem, QueueSection } from "@butterui/vue";
import { Delete02Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Queue label="Work for the agent" class="max-w-md">
    <QueueSection label="Up next" :count="2">
      <QueueItem description="Sent 2 minutes ago">
        Also cover the empty state
        <template #actions>
          <Button variant="ghost" size="xs" iconOnly aria-label="Remove">
            <HugeIcon :icon="Delete02Icon" />
          </Button>
        </template>
      </QueueItem>
      <QueueItem>
        Then open a pull request
        <template #actions>
          <Button variant="ghost" size="xs" iconOnly aria-label="Remove">
            <HugeIcon :icon="Delete02Icon" />
          </Button>
        </template>
      </QueueItem>
    </QueueSection>
    <QueueSection label="Done" :count="1">
      <QueueItem status="complete">Write the search route</QueueItem>
    </QueueSection>
  </Queue>
</template>
