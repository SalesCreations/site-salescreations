// Development only: loads draft content for the Storyblok Visual Editor.
// The preview token can read unpublished content, so it must never reach the browser.
export default defineEventHandler(async (event) => {
  if (!process.dev) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const config = useRuntimeConfig()
  const { slug, ...params } = getQuery(event)
  const previewToken = config.storyblokPreviewToken
  if (!previewToken) {
    console.warn('[storyblok] STORYBLOK_PREVIEW_TOKEN is not set: showing published content, without live editing')
  }

  try {
    return await $fetch(`https://api.storyblok.com/v2/cdn/stories${slug ? `/${slug}` : ''}`, {
      params: {
        ...params,
        version: previewToken ? 'draft' : 'published',
        token: previewToken || config.public.accessTokenSb,
      },
    })
  } catch (error) {
    // Do not forward the original error: its URL contains the token.
    const statusCode = error?.response?.status ?? 502
    console.error('[storyblok] request failed with status', statusCode)
    throw createError({ statusCode, statusMessage: 'Storyblok request failed' })
  }
})
