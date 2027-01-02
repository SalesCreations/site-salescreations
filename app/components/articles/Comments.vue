<template>
  <section class="comments-section mt-16 pt-10 border-t border-gray-200 dark:border-gray-700">
    <h2 class="font-serif font-bold text-3xl mb-8">{{ $t('comments') }}</h2>
    <div ref="container" />
  </section>
</template>

<script setup>
// Comments are GitHub Discussions, shown by https://giscus.app
// These IDs are public. Get them at giscus.app, or after moving the comments to another repository.
const REPO = 'SalesCreations/site-salescreations'
const REPO_ID = 'MDEwOlJlcG9zaXRvcnkzMzg5MTU5MTM='
// Only maintainers and giscus can open discussions in this category; anyone can reply
const CATEGORY = 'Announcements'
const CATEGORY_ID = 'DIC_kwDOFDNySc4DO9fA'

const props = defineProps({
  // Identifies the article's discussion, and becomes its title
  term: { type: String, required: true },
})

const { locale } = useI18n()
const { isDark } = useTheme()
const container = ref(null)

const GISCUS_ORIGIN = 'https://giscus.app'
const giscusTheme = () => (isDark.value ? 'transparent_dark' : 'light')
const updateTheme = () => {
  const frame = container.value?.querySelector('iframe.giscus-frame')
  frame?.contentWindow.postMessage({ giscus: { setConfig: { theme: giscusTheme() } } }, GISCUS_ORIGIN)
}
watch(isDark, updateTheme)

// The frame loads late, and misses a theme change made before that. Its first message says it is ready.
const onGiscusReady = (event) => {
  if (event.origin !== GISCUS_ORIGIN) return
  window.removeEventListener('message', onGiscusReady)
  updateTheme()
}
onUnmounted(() => window.removeEventListener('message', onGiscusReady))

onMounted(() => {
  window.addEventListener('message', onGiscusReady)
  const script = document.createElement('script')
  script.src = `${GISCUS_ORIGIN}/client.js`
  script.async = true
  script.crossOrigin = 'anonymous'
  Object.assign(script.dataset, {
    repo: REPO,
    repoId: REPO_ID,
    category: CATEGORY,
    categoryId: CATEGORY_ID,
    // Not `pathname`: direct links end with a slash and menu links do not, which would split the comments
    mapping: 'specific',
    term: props.term,
    // Without it, `writing/x` could also match the discussion of `pt-br/writing/x`
    strict: '1',
    reactionsEnabled: '1',
    inputPosition: 'top',
    theme: giscusTheme(),
    lang: locale.value === 'pt-br' ? 'pt' : 'en',
    loading: 'lazy',
  })
  // giscus adds its iframe right after this script
  container.value.appendChild(script)
})
</script>
