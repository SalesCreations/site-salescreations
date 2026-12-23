import { createApiClient, StoryblokVue } from '@storyblok/vue'

// `nuxt dev` reads drafts when STORYBLOK_PREVIEW_TOKEN is set. That token stays on the server:
// the browser asks /api/storyblok, which adds it. Builds only use the public token.
export default defineNuxtPlugin(({ vueApp }) => {
  const config = useRuntimeConfig()
  const options = { ...config.public.storyblok.clientOptions, inlineRelations: true, inlineLinks: true }

  if (import.meta.dev && config.public.storyblokDrafts) {
    if (import.meta.server) options.accessToken = config.storyblokPreviewToken
    else options.baseUrl = `${window.location.origin}/api/storyblok`
  }

  vueApp.use(StoryblokVue, { client: createApiClient(options) })
})
