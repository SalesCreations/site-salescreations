<template>
  <div v-editable="block" class="px-4">
    <StoryblokBlock v-for="child in block.body" :key="child._uid" :block="child" />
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