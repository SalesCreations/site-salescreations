<template>
  <div v-editable="block" class="timeline">
    <TimelineCardTimeline v-for="event in block.events" :key="event._uid" :event="event" />
  </div>
</template>

<script setup>
defineProps({
  block: {
    type: Object,
    required: true,
  },
})
</script>