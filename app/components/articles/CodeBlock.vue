<template>
  <pre><code :class="['hljs', attrs?.class]" v-html="highlighted" /></pre>
</template>

<script setup>
import hljs from 'highlight.js'
import 'highlight.js/styles/base16/dracula.css'

// Rich text passes the code as `content` and its language as `attrs.class` ("language-js").
const props = defineProps({
  attrs: { type: Object, default: () => ({}) },
  content: { type: Array, default: () => [] },
})

const highlighted = computed(() => {
  const code = props.content.map((node) => node.text ?? '').join('')
  const language = props.attrs?.class?.replace('language-', '')

  return hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : hljs.highlightAuto(code).value
})
</script>
