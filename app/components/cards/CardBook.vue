<template>
  <a :href="book.url" target="_blank" rel="noreferrer" class="card-book block w-full">
    <div class="cover rounded border border-black overflow-hidden bg-gray-100 mb-3">
      <img :src="book.cover" alt="" loading="lazy" class="h-full w-full object-contain" />
    </div>
    <h3 class="text-sm font-black">{{ book.title }}</h3>
  </a>
</template>

<script setup>
const props = defineProps({
  book: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.cover {
  aspect-ratio: 2 / 3;
}
.card-book:hover h3 {
  background-color: #fff88f;
}
</style>
