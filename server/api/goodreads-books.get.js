// Goodreads no longer gives out API keys, so this reads its public "custom widget":
// a script that contains the HTML of the books on a shelf. It needs no key.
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
    .split('gr_custom_each_container_')
    .slice(1)
    .map((html) => {
      const [, url, title] = html.match(/gr_custom_title_\d*">\s*<a[^>]*href="([^"?]+)[^>]*>([^<]*)</) ?? []
      const [, author] = html.match(/gr_custom_author_\d*">[\s\S]*?<a[^>]*>([^<]*)</) ?? []
      const [, cover] = html.match(/<img[^>]*src="([^"]+)"/) ?? []
      return {
        id: url?.split('/').pop(),
        url,
        title: toText(title),
        author: toText(author),
        // Stars given by the owner. 0 means that the book has no rating.
        rating: html.match(/star_active/g)?.length ?? 0,
        // The widget links a tiny cover. The size is part of the file name.
        cover: cover?.replace(/\._S[XY]\d+_/, '._SX300_'),
      }
    })
    .filter(({ url, title, cover }) => url?.startsWith('https://www.goodreads.com/') && title && cover)

export default defineEventHandler(async () => {
  const shelfUrl = `https://www.goodreads.com/review/list/${userId}?shelf=read`

  try {
    const script = await $fetch(`https://www.goodreads.com/review/custom_widget/${userId}`, {
      params: {
        // Goodreads caches the options of each widget_id, and ignores them without one.
        // A new number on every build keeps the list current.
        widget_id: Date.now(),
        shelf: 'read',
        num_books: maxBooks,
        sort: 'date_read',
        order: 'd',
        show_author: 1,
        show_cover: 1,
        show_rating: 1,
        show_title: 1,
      },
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
