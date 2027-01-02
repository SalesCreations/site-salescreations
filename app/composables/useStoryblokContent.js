// `nuxt dev` shows drafts when a preview token is set. Builds always show published content.
const useStoryblokVersion = () => (import.meta.dev && useRuntimeConfig().public.storyblokDrafts ? 'draft' : 'published')

const trimSlashes = (path) => path.replace(/^\/+|\/+$/g, '')

// Loads one story, follows edits from the Visual Editor, and shows the 404 page if it does not exist.
export const useStoryblokStory = async (slug, query = {}) => {
  const { story, error } = await useAsyncStoryblok(trimSlashes(slug), {
    api: { version: useStoryblokVersion(), ...query },
  })

  if (error.value || !story.value) {
    throw createError({
      statusCode: error.value?.statusCode ?? 404,
      statusMessage: error.value?.statusMessage || 'Story not found',
      fatal: true,
    })
  }

  return story
}

// Loads the stories of a folder, without its start page.
export const useStoryblokStories = async (folder) => {
  const client = useStoryblokClient()
  const query = { version: useStoryblokVersion(), starts_with: folder }

  const { data, error } = await useAsyncData(`stories:${JSON.stringify(query)}`, async () => {
    const { data } = await client.stories.list({ query, throwOnError: true })
    return data.stories.filter((story) => !story.is_startpage)
  })
  if (error.value) throw error.value

  return data
}

// Loads the articles of a folder, newest first. Storyblok returns the order of the editor, not of the dates.
export const useStoryblokArticles = async (folder) => {
  const stories = await useStoryblokStories(folder)
  // A draft has no publication date yet
  const date = (story) => story.first_published_at || story.created_at

  return computed(() => [...stories.value].sort((a, b) => date(b).localeCompare(date(a))))
}
