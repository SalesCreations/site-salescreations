const PER_PAGE = 30 // The maximum Unsplash accepts

// Both languages use the same photos. Reading them once per build saves the hourly request limit.
let photosRequest

// Runs only on the server (or during prerender), so the key never reaches the browser.
export default defineEventHandler(async () => {
  const { unsplashKey } = useRuntimeConfig()
  if (!unsplashKey) return []

  photosRequest ??= fetchAllPhotos(unsplashKey)
  try {
    return await photosRequest
  } catch (error) {
    photosRequest = undefined
    console.error('[unsplash-photos] request failed with status', error?.response?.status ?? 'unknown')
    return []
  }
})

async function fetchAllPhotos(unsplashKey) {
  const fetchPage = (page) => $fetch.raw('https://api.unsplash.com/users/salescreations/photos', {
    headers: { Authorization: `Client-ID ${unsplashKey}` },
    params: { per_page: PER_PAGE, page },
  })

  const first = await fetchPage(1)
  const totalPages = Math.ceil(Number(first.headers.get('x-total')) / PER_PAGE)
  const others = await Promise.all(
    Array.from({ length: Math.max(totalPages - 1, 0) }, async (_, index) => {
      try {
        return await fetchPage(index + 2)
      } catch (error) {
        // Keep the photos of the other pages
        console.error('[unsplash-photos] request failed with status', error?.response?.status ?? 'unknown')
        return { _data: [] }
      }
    }),
  )

  return [first, ...others].flatMap((response) => response._data).map(({ id, width, height, links, urls, user }) => ({
    id,
    width,
    height,
    links: { html: links?.html },
    urls: { regular: urls?.regular },
    user: { name: user?.name },
  }))
}
