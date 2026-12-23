# Architecture

How the site works and why. For anyone changing the code.

The site is built with Nuxt 3.0.0, Tailwind CSS and Storyblok, and served as static files by Netlify.

## How data reaches the page

**Deployed site.** Everything is read once, during the build:

```
Storyblok (published) ──────────────────────┐
GitHub, Dribbble, Unsplash ── server/api ───┴─► nuxt build ─► static pages ─► visitor
```

When a visitor follows a link, the page loads its data from a `_payload.js` file created by the build. The `/api/*` routes are not deployed.

**`yarn dev`.** Pages are rendered on each request, and Storyblok content goes through `/api/storyblok`, which adds the preview token on the server:

```
Storyblok (draft) ── server/api/storyblok ── page ◄── live edits ── Visual Editor
```

Without a preview token, development shows published content and prints a warning.

## Where things are

| Path | Contains |
|---|---|
| `composables/useStoryblokContent.js` | The only place that loads Storyblok content |
| `server/api/` | Calls that need a private key |
| `storyblok/` | One component per Storyblok block; the file name is the block name |
| `components/` | Interface components, named by folder: `cards/CardPost.vue` is `CardsCardPost` |
| `pages/` | Routes. Each one also exists under `/pt-br` |
| `assets/locales/` | Interface text in both languages |
| `services/` | Unused code from an earlier version |

## Decisions

**Private keys stay in `server/api`.** Nuxt sends everything in `runtimeConfig.public` to the browser, inside the page. Keys therefore live in the private part, and the routes return only the fields the page shows. If a call fails, the route logs the status and returns an empty list: a broken Dribbble key should not stop an article from being published. The cost is that failures are silent, so check those sections after a deploy.

**Two Storyblok tokens.** The public one is visible to visitors, so it must only read published content. The preview one reads drafts, so it is only loaded by `nuxt dev`, and `/api/storyblok` returns 404 in a build.

**Content is loaded while rendering on the server.** Article and project pages once used `server: false`. Rendering them during the build then failed, so they were missing from the site: links from the lists could work, but direct links returned 404.

**A page is built only if something links to it.** Nuxt starts from the routes in `nitro.prerender.routes` and follows links. A story that no page links to is not built.

**One copy of the Storyblok SDK in development.** With an empty Vite cache, the Storyblok plugin and the pages loaded different copies, and article text disappeared after the page loaded. Listing `@storyblok/vue` in `vite.optimizeDeps.include` prevents this.

**Vue is sent with its template compiler.** Articles can contain Spotify and YouTube blocks. Their HTML is turned into components in the browser by `vue3-runtime-template`, which needs the compiler. This is why `nuxt.config.js` has an alias for `vue`.

**`dev-ssl` trusts the mkcert authority.** In development, Nuxt calls itself over HTTPS. Newer Node versions reject the local certificate unless `NODE_EXTRA_CA_CERTS` points to the authority that signed it.

**VWO runs before the page appears.** The A/B testing script is inline in `nuxt.config.js` and hides the page for up to 2 seconds while it loads its settings. Consider it when the first load looks slow or blank.

## Common changes

**Add a page.** Create it in `pages/`, add its text to both locale files, link it in `components/shared/Navbar.vue`, and add its route to `nitro.prerender.routes`, `sitemap.include` and the robots `Allow` list in `nuxt.config.js`.

**Add a Storyblok block.** Create `storyblok/<BlockName>.vue` with a `blok` prop and `v-editable="blok"` on its root element. Blocks inside article text are different: they also need a case in the `resolver` of `pages/writing/[slug].vue`.

**Add an external source.** Create `server/api/<name>.get.js`, add its key to the private part of `runtimeConfig`, and document the variable in `.env.example` and [Environment and deploy](environment-and-deploy.md).
