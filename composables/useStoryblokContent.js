const STORIES_URL = 'https://api.storyblok.com/v2/cdn/stories'

const trimSlashes = (path) => path.replace(/^\/+|\/+$/g, '')

// Loads from Storyblok. Pass a `slug` for one story, or only `params` for a list.
// - `nuxt dev`: drafts, through /api/storyblok, which keeps the preview token on the server.
// - builds: published content, with the public token.
export const useStoryblokFetch = ({ slug = '', params = {} } = {}) => {
  const config = useRuntimeConfig()
  const path = trimSlashes(slug)
  const key = `storyblok:${path}:${JSON.stringify(params)}`

  if (process.dev) {
    return useFetch('/api/storyblok', { key, params: { ...params, slug: path } })
  }

  return useFetch(path ? `${STORIES_URL}/${path}` : STORIES_URL, {
    key,
    params: { ...params, version: 'published', token: config.public.accessTokenSb },
  })
}

// Loads one story and keeps it in sync with the Storyblok Visual Editor.
export const useStoryblokStory = async (slug, params = {}) => {
  const story = ref(null)

  // Must be registered before the first `await`.
  onMounted(() => {
    if (story.value?.id) {
      useStoryblokBridge(story.value.id, (updated) => (story.value = updated))
    }
  })

  const { data } = await useStoryblokFetch({ slug, params })
  if (!data.value?.story) {
    throw createError({ statusCode: 404, statusMessage: 'Story not found', fatal: true })
  }

  story.value = data.value.story
  return story
}
