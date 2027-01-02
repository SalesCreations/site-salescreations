# Architecture

How the site works and why. For anyone changing the code.

The site is built with Nuxt 4, Tailwind CSS and Storyblok (`@storyblok/nuxt` 12), and served as static files by Netlify.

## How data reaches the page

**Deployed site.** Everything is read once, during the build:

```
Storyblok (published) ──────────────────────────────┐
GitHub, Dribbble, Unsplash, Goodreads ─ server/api ─┴─► nuxt generate ─► static pages ─► visitor
```

When a visitor follows a link, the page loads its data from a `_payload.json` file created by the build. The `/api/*` routes are not deployed.

**`pnpm dev`.** The server renders the first page with drafts. When you follow a link, the browser asks `/api/storyblok`, which adds the preview token on the server:

```
Storyblok (draft) ── server/api/storyblok ── page ◄── live edits ── Visual Editor
```

Without a preview token, development shows published content and prints a warning.

## Where things are

| Path | Contains |
|---|---|
| `app/composables/useStoryblokContent.js` | The only place that loads Storyblok content |
| `app/plugins/storyblok.js` | Creates the Storyblok client |
| `server/api/` | Calls to external services, including those that need a private key |
| `app/storyblok/` | One component per Storyblok block; the file name is the block name |
| `app/components/` | Interface components, named by folder: `cards/CardPost.vue` is `CardsCardPost` |
| `app/pages/` | Routes. Each one also exists under `/pt-br` |
| `app/composables/useTheme.js` | Reads and changes the light or dark theme |
| `i18n/locales/` | Interface text in both languages |

## Decisions

**Private keys stay in `server/api`.** Nuxt sends everything in `runtimeConfig.public` to the browser, inside the page. Keys therefore live in the private part, and the routes return only the fields the page shows. If a call fails, the route logs the status and returns an empty list: a broken Dribbble key should not stop an article from being published. The cost is that failures are silent, so check those sections after a deploy.

**Books come from the Goodreads widget.** Goodreads stopped giving out API keys, and its shelf RSS feeds returned 404 when this was built (January 2027). `server/api/goodreads-books.get.js` reads the public widget made for embedding a shelf, and the user ID is in that file. Each request sends a new `widget_id`: Goodreads caches the options of each ID, and without one it ignores them and returned 5 of the 38 books. The widget has no reading date, and the pages that show the exact one need a login, so the year comes from the public "Year in Books" pages. The HTML can change without notice. When no book is found, the page hides the section.

**The build loads every Unsplash photo; scrolling only shows them.** `/api/*` does not exist on the deployed site, so the browser cannot ask for the next page of photos. `server/api/unsplash-photos.get.js` reads all the pages during the build, and `app/pages/photograph.vue` adds 30 photos each time the visitor gets near the end. The images are still downloaded only when they are about to appear. Unsplash allows 50 requests per hour with a demo key, and 290 photos take 10, so the route keeps the result and both languages share it. About five builds in the same hour reach the limit.

**Two Storyblok tokens.** The public one is visible to visitors, so it must only read published content. The preview one reads drafts, so it is only loaded by `nuxt dev`, and `/api/storyblok` returns 404 in a build.

**Content is loaded while rendering on the server.** Article and project pages once used `server: false`. Rendering them during the build then failed, so they were missing from the site: links from the lists could work, but direct links returned 404.

**A page is built only if something links to it.** Nuxt starts from the routes in `nitro.prerender.routes` and follows links. A story that no page links to is not built.

**The site creates its own Storyblok client.** By default, `@storyblok/nuxt` uses one token for the server and the browser. `enableSudoMode` turns that off, and `app/plugins/storyblok.js` creates the client instead: in development, the server uses the preview token and the browser asks `/api/storyblok`.

**Article text is rendered with `StoryblokRichText`.** It turns Storyblok content into components without compiling templates in the browser. Code blocks use `app/components/articles/CodeBlock.vue`, which adds the colors.

**Tailwind also scans `app/storyblok/`.** `@nuxtjs/tailwindcss` only looks for classes in the default Nuxt folders, such as `app/components/` and `app/pages/`. A class used only in a Storyblok block then gets no CSS, without any warning: YouTube videos lost their 16:9 shape this way. `tailwindcss.config.content` in `nuxt.config.js` adds the folder. Do the same for any new folder with components outside the default ones.

**The dark theme is a class on `<html>`.** The site follows the visitor's system until they use the button in the menu, and the browser then remembers the choice. The pages are built before anyone visits them, so they cannot contain the visitor's theme: an inline script in `nuxt.config.js` adds the `dark` class before the page appears, and there is no white flash. It runs after the VWO script, because VWO covers the page with a white layer that must also become dark. `app/composables/useTheme.js` changes the theme. Printed pages are always light.

**Comments are GitHub Discussions.** `app/components/articles/Comments.vue` shows them with [giscus](https://giscus.app), so the site needs no database or private key. Visitors need a GitHub account to comment. The browser loads the comments directly from giscus.app, so new ones appear without a deploy. Each article has its own discussion, in each language, found by its Storyblok address (such as `pt-br/writing/meus-celulares`). The page address is not used because it can end with a slash or not. giscus creates the discussion at the first comment or reaction.

**The address decides the language.** `detectBrowserLanguage` is off. When it is on, the home page sends visitors to another language while it loads, and the page mixes both.

**Page addresses have no trailing slash in the code.** The links use `/work`. If `nitro.prerender.routes` used `/work/`, both forms would write the same file at the same time and could corrupt it. Netlify and the sitemap add the slash.

**pnpm needs a decision about install scripts.** The install fails when a dependency has a script that is not listed in `pnpm-workspace.yaml`. Use `false` unless the site needs the script.

**`dev-ssl` trusts the mkcert authority.** In development, Nuxt calls itself over HTTPS. Newer Node versions reject the local certificate unless `NODE_EXTRA_CA_CERTS` points to the authority that signed it.

**VWO runs before the page appears.** The A/B testing script is inline in `nuxt.config.js` and hides the page for up to 2 seconds while it loads its settings. Consider it when the first load looks slow or blank. See [Analytics and experiments](analytics.md#open-a-page-without-vwo).

## Common changes

**Add something with color.** Check it in both themes. Use `bg-page`, `text-ink` and `border-ink` instead of white and black: they change with the theme, and their values are in `app/assets/css/main.css`. Use `dark:` classes for other colors, such as `text-gray-700 dark:text-gray-300`, and `currentColor` in icons. Text on the yellow highlight must be black. `SharedHeader` inverts its image in the dark theme, which suits black and white drawings; add `photo` when the image is a photo.

**Add a page.** Create it in `app/pages/`, add its text to both locale files, link it in `app/components/shared/Navbar.vue`, and add its route to `nitro.prerender.routes` and the robots `allow` list in `nuxt.config.js`.

**Add a Storyblok block.** Create `app/storyblok/<BlockName>.vue` with a `block` prop and `v-editable="block"` on its root element. It also works inside article text.

**Add an external source.** Create `server/api/<name>.get.js`, add its key to the private part of `runtimeConfig`, and document the variable in `.env.example` and [Environment and deploy](environment-and-deploy.md).
