<template>
  <a
    :href="book.url"
    target="_blank"
    rel="noreferrer"
    class="card-book block w-full min-w-0"
    @mouseenter="checkTitle"
    @focus="checkTitle"
  >
    <div class="cover rounded border border-ink overflow-hidden bg-gray-100 dark:bg-gray-800 mb-3">
      <img :src="book.cover" alt="" loading="lazy" class="h-full w-full object-contain" />
    </div>
    <div class="relative">
      <h3 ref="title" class="text-sm font-black truncate">{{ book.title }}</h3>
      <!-- Hidden from screen readers, which already read the whole title above -->
      <span
        v-if="isTruncated"
        aria-hidden="true"
        class="tooltip absolute bottom-full left-0 w-full mb-1 p-2 rounded bg-ink text-page text-xs pointer-events-none"
      >
        {{ book.title }}
      </span>
    </div>
    <p class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ book.author }}</p>
    <p v-if="book.rating" class="text-sm" role="img" :aria-label="$t('bookRating', { rating: book.rating })">
      {{ '★'.repeat(book.rating) }}<span class="text-gray-300 dark:text-gray-600">{{ '★'.repeat(5 - book.rating) }}</span>
    </p>
    <p v-if="book.readYear" class="text-xs text-gray-500 dark:text-gray-400">{{ $t('bookReadIn', { year: book.readYear }) }}</p>
  </a>
</template>

<script setup>
const props = defineProps({
  book: {
    type: Object,
    required: true,
  },
})

// The tooltip is only useful when the title does not fit in one line
const title = ref(null)
const isTruncated = ref(false)
const checkTitle = () => {
  isTruncated.value = title.value.scrollWidth > title.value.clientWidth
}
</script>

<style scoped>
.cover {
  aspect-ratio: 2 / 3;
}
.card-book:hover h3 {
  background-color: var(--color-highlight-soft);
}
.tooltip {
  visibility: hidden;
}
.card-book:hover .tooltip,
.card-book:focus-visible .tooltip {
  visibility: visible;
}
</style>
