// Runs only on the server (or during prerender), so the key never reaches the browser.
export default defineEventHandler(async () => {
  const { unsplashKey } = useRuntimeConfig()
  if (!unsplashKey) return []

  try {
    const photos = await $fetch('https://api.unsplash.com/users/salescreations/photos', {
      headers: { Authorization: `Client-ID ${unsplashKey}` },
      params: { per_page: 28 },
    })
    return photos.map(({ id, width, height, links, urls, user }) => ({
      id,
      width,
      height,
      links: { html: links?.html },
      urls: { regular: urls?.regular },
      user: { name: user?.name },
    }))
  } catch (error) {
    console.error('[unsplash-photos] request failed with status', error?.response?.status ?? 'unknown')
    return []
  }
})
