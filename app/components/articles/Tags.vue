<template>
  <ul v-if="tags?.length" class="flex flex-wrap gap-2" :aria-label="$t('tags')">
    <li
      v-for="tag in tags"
      :key="tag"
      class="rounded-full border border-gray-400 dark:border-gray-600 px-3 py-1 text-xs text-gray-700 dark:text-gray-300"
    >
      {{ label(tag) }}
    </li>
  </ul>
</template>

<script setup>
defineProps({
  // Values of the `tags` field of an article
  tags: {
    type: Array,
    default: () => [],
  },
})

const { t, te } = useI18n()

// A tag created in Storyblok still appears before it has a translation
const label = (tag) => (te(`tagNames.${tag}`) ? t(`tagNames.${tag}`) : tag)
</script>
