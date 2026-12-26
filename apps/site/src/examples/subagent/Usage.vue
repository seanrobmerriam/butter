<script setup lang="ts">
import { Subagent, Tool } from "@butterui/vue";

const input = JSON.stringify({ query: "focus trap" });
</script>

<template>
  <div class="flex w-full max-w-lg flex-col gap-3">
    <Subagent
      name="Researcher"
      task="Find how other libraries handle focus"
      status="complete"
      meta="42 s"
      defaultOpen
    >
      <Tool name="search_docs" status="complete" :input="input" output="6 results" />
      <p>Most of them send focus back to the button that opened the dialog.</p>
    </Subagent>
    <Subagent
      name="Reviewer"
      task="Check the change for regressions"
      status="running"
    >
      <p>Reading the diff.</p>
    </Subagent>
  </div>
</template>
