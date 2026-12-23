// Development only: loads drafts for the Storyblok Visual Editor when the browser changes page.
// The preview token can read unpublished content, so it must never reach the browser.
export default defineEventHandler(async (event) => {
  const token = useRuntimeConfig(event).storyblokPreviewToken
  const path = getRouterParam(event, 'path') ?? ''
  if (!import.meta.dev || !token || !path.startsWith('v2/cdn/')) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  try {
    return await $fetch(`https://api.storyblok.com/${path}`, { query: { ...getQuery(event), token } })
  } catch (error) {
    // Do not forward the original error: its URL contains the token.
    const statusCode = error?.response?.status ?? 502
    console.error('[storyblok] request failed with status', statusCode)
    throw createError({ statusCode, statusMessage: 'Storyblok request failed' })
  }
})
