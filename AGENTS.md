# Instructions for coding agents

## Goal

This is Rafael Sales' portfolio and blog. It lets the owner publish from a visual editor while visitors get fast static pages. A change is good when it helps a visitor or the person editing content, keeps both languages working, and exposes no private key.

`docs/` is the source of truth for decisions. Read the page that matches the task before editing:

- Content, drafts, Visual Editor: [docs/content-editing.md](docs/content-editing.md)
- Keys, Netlify, deploys: [docs/environment-and-deploy.md](docs/environment-and-deploy.md)
- Data flow, rendering, decisions: [docs/architecture.md](docs/architecture.md)
- PostHog events: [docs/analytics.md](docs/analytics.md)
- Something fails: [docs/troubleshooting.md](docs/troubleshooting.md)

## Method

- Use the Node version in `.nvmrc` (`nvm use`) and pnpm. Do not create a `package-lock.json` or a `yarn.lock`.
- Load Storyblok content through `useStoryblokStories` (the stories of a folder), `useStoryblokArticles` (the same, newest first) or `useStoryblokStory` (one story) from `app/composables/useStoryblokContent.js`. They choose draft or published content.
- Call APIs that need a private key from a route in `server/api`, and return only the fields the page uses. Copy `server/api/unsplash-photos.get.js`.
- Put interface text in both `i18n/locales/en.json` and `i18n/locales/pt-br.json`, and build links with `localePath`.
- Components in `app/storyblok/` receive the block as the `block` prop. Add `v-editable="block"` to their root element. Follow the [@storyblok/nuxt 12 documentation](https://www.storyblok.com/docs/libraries/js/nuxt-sdk), not older examples with `blok` or `StoryblokComponent`.
- Work on a branch and open a pull request against `main`. Merging to `main` deploys to production.
- When a change alters a behavior or decision described in `docs/`, update that page in the same pull request.

## Do not

- Do not put a private key in `runtimeConfig.public`, in a variable starting with `NUXT_PUBLIC_`, or in code that runs in the browser.
- Do not use a Storyblok **preview** token in `ACCESS_TOKEN_SB`: that value is public, and a preview token reads drafts.
- Do not commit `.env` or `*.pem`, and do not print key values in logs, commits or pull requests.
- Do not set `server: false` when loading a page's content. The page is then missing from the build, and its direct link returns 404.
- Do not turn off `enableSudoMode` in `nuxt.config.js`: `app/plugins/storyblok.js` keeps the preview token on the server. See [Architecture](docs/architecture.md#decisions).
- Do not end the routes in `nitro.prerender.routes` with a slash. The same file is then written twice and can be corrupted.
- Do not call `/api/*` routes from a click or other browser event. They do not exist on the deployed site.

## Validate

There are no automated tests, linter or CI checks beyond the Netlify deploy preview. Check changes this way:

1. Stop the dev server, because both use `.nuxt`, and run `pnpm generate`. It must finish, and its list of pages must include the ones you touched.
2. Read the output for `request failed with status`. The build succeeds even when an API rejects its key, and that section is empty.
3. Open the changed page in both languages and both themes, by direct link **and** through the menu. They load data differently.
4. If you touched keys or configuration, search `.output/public` for the private values. There must be no match.
5. In the pull request, say what you did not test.

## Where knowledge goes

Decisions that must outlive a session go in `docs/`. Task progress and handoff notes do not: keep them in the pull request or in your own memory tool.
