// Runs only on the server (or during prerender), so the token never reaches the browser.
export default defineEventHandler(async () => {
  const { dribbbleToken } = useRuntimeConfig()
  if (!dribbbleToken) return []

  try {
    const shots = await $fetch('https://api.dribbble.com/v2/user/shots', {
      headers: { Authorization: `Bearer ${dribbbleToken}` },
    })
    return shots.slice(0, 5).map(({ id, html_url, title, tags, images }) => ({
      id,
      html_url,
      title,
      tags,
      images: { two_x: images?.two_x },
    }))
  } catch (error) {
    console.error('[dribbble-shots] request failed with status', error?.response?.status ?? 'unknown')
    return []
  }
})
