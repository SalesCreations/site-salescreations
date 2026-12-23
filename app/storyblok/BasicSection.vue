<template>
  <section v-if="block" v-editable="block" class="skills-section py-5">
    <h2 class="text-5xl font-black py-5">{{ block.headline }}</h2>
    <StoryblokBlock v-for="componentArea in block.componentArea" :key="componentArea._uid" :block="componentArea" />
  </section>
</template> 

<script setup>
defineProps({
  block: {
    type: Object,
    required: true,
  },
})
</script>
