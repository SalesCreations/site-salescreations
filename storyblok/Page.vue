<template>
  <div v-editable="blok" class="px-4">
    <StoryblokComponent v-for="child in blok.body" :key="child._uid" :blok="child" />
  </div>
</template>

<script setup>
defineProps({
  blok: {
    type: Object,
    required: true,
  },
})
</script>