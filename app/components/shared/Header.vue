<template>
  <header class="header grid gap-4 grid-cols-10 py-10">
    <div class="col-span-10 flex flex-wrap content-center">
      <h1 class="text-5xl font-black mb-8">{{ title }}</h1>
      <img :class="{ 'dark:invert dark:mix-blend-screen': !photo }" :src="`/${img}`" width="895.875" height="268.031" :alt="`${title} Image`" />
    </div>
  </header>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  img: {
    type: String,
    required: true,
  },
  // Black and white drawings are inverted in the dark theme. Photos are not.
  photo: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
img {
  animation: 1s appear;
  margin: auto;
  aspect-ratio: attr(width) / attr(height);
}

@keyframes appear {
  0% {
    opacity: 0;
  }
}
</style>
