// Goodreads no longer gives out API keys, so this reads its public "grid widget":
// a script that contains the HTML of the covers on a shelf. It needs no key.
const userId = '133687174'
const maxBooks = 12

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
const toText = (html = '') =>
  html
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => entities[name])
    .replace(/\s+/g, ' ')
    .trim()

const parseBooks = (script) =>
  script
    // The HTML is inside a JavaScript string: undo its escapes
    .replace(/\\n/g, '\n')
    .replace(/\\(.)/g, '$1')
    .split('gr_grid_book_container')
    .slice(1)
    .map((html) => {
      const [, title, url] = html.match(/<a title="([^"]*)"[^>]*href="([^"?]+)/) ?? []
      const [, cover] = html.match(/<img[^>]*src="([^"]+)"/) ?? []
      return {
        id: url?.split('/').pop(),
        url,
        title: toText(title),
        // The widget links a tiny cover. The size is part of the file name.
        cover: cover?.replace(/\._S[XY]\d+_/, '._SX300_'),
      }
    })
    .filter(({ url, title, cover }) => url?.startsWith('https://www.goodreads.com/') && title && cover)

export default defineEventHandler(async () => {
  const shelfUrl = `https://www.goodreads.com/review/list/${userId}?shelf=read`

  try {
    const script = await $fetch(`https://www.goodreads.com/review/grid_widget/${userId}`, {
      params: { shelf: 'read', num_books: maxBooks, sort: 'date_read', order: 'd' },
      responseType: 'text',
    })
    const books = parseBooks(script)
    // Goodreads answers 200 even when the profile is private or does not exist
    if (!books.length) console.error('[goodreads-books] request failed with status 200: no books in the widget')
    return { shelfUrl, books }
  } catch (error) {
    console.error('[goodreads-books] request failed with status', error?.response?.status ?? 'unknown')
    return { shelfUrl, books: [] }
  }
})
