<template>
  <div v-editable="block">
    <iframe 
      class="w-full aspect-video"
      :src="block.url.url" 
      title="YouTube video player" 
      frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
      loading="lazy"
    ></iframe>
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