// Goodreads no longer gives out API keys, so this reads its public "custom widget":
// a script that contains the HTML of the books on a shelf. It needs no key.
const userId = '133687174'
const maxBooks = 12
// First year with books that have a reading date
const firstYear = 2021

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
        // The cover's file name is the book ID, which the "Year in Books" pages also use
        bookId: cover?.match(/\/(\d+)\.[^/]*$/)?.[1],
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

// The widget has no reading date, and the pages that show it need a login.
// The public "Year in Books" pages list the books read in each year.
const loadReadYears = async () => {
  const years = {}
  const count = new Date().getFullYear() - firstYear + 1
  const pages = await Promise.all(
    Array.from({ length: count }, async (_, index) => {
      const year = firstYear + index
      try {
        const html = await $fetch(`https://www.goodreads.com/user/year_in_books/${year}/${userId}`, { responseType: 'text' })
        return { year, html: html ?? '' }
      } catch (error) {
        const status = error?.response?.status ?? 'unknown'
        // A year without books can answer 404
        if (status !== 404) console.error(`[goodreads-books] year ${year} request failed with status`, status)
        return { year, html: '' }
      }
    })
  )
  // In ascending order, so a book that was read again keeps the last year
  for (const { year, html } of pages) {
    for (const [, bookId] of html.matchAll(/\/book\/show\/(\d+)/g)) years[bookId] = year
  }
  if (!Object.keys(years).length) console.error('[goodreads-books] request failed with status 200: no books in the years')
  return years
}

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
    const years = await loadReadYears()
    return { shelfUrl, books: books.map(({ bookId, ...book }) => ({ ...book, readYear: years[bookId] })) }
  } catch (error) {
    console.error('[goodreads-books] request failed with status', error?.response?.status ?? 'unknown')
    return { shelfUrl, books: [] }
  }
})
