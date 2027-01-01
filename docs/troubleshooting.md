# Troubleshooting

Start from what you see.

## On the deployed site

**The repositories, shots or photos are empty.**
The API rejected the key or it is missing. Look in the deploy log for `[github-pins]`, `[dribbble-shots]` or `[unsplash-photos]` followed by `request failed with status`. Status 401 means the key is invalid. Status 403 or 429 from Unsplash usually means the hourly request limit was reached: wait an hour and deploy again. If only some photos are missing, one of its pages failed. If the log shows nothing, the variable is not set for that deploy context. Fix it in Netlify and deploy again.

**The books section is missing.**
Look in the deploy log for `[goodreads-books]`. Status 200 means Goodreads answered without books: the profile is private, the user ID in `server/api/goodreads-books.get.js` is wrong, or the widget's HTML changed.

**An article or project returns 404.**
Check, in this order:
1. It is published in Storyblok, not only saved.
2. There was a deploy after it was published.
3. A page links to it. See [Where a story must be](content-editing.md#where-a-story-must-be).

**Several content pages return 404 after a deploy.**
`ACCESS_TOKEN_SB` was probably invalid during the build. Replace it and deploy again.

**I published, but the site did not change.**
Pages are built during the deploy. Trigger one, or [automate it](environment-and-deploy.md#publish-content-automatically).

**Netlify blocks the deploy because it found a secret.**
If the variable is public, such as `ACCESS_TOKEN_SB`, it should not be marked as secret. If it is private, the code is exposing it: do not bypass the check.

**The deploy fails with `ERR_PNPM_IGNORED_BUILDS`.**
A new dependency has an install script. Add it to `allowBuilds` in `pnpm-workspace.yaml`.

**The deploy fails with `MISSING_EXPORT`, or warns that the app resolves an old `vue`.**
Netlify restored old packages from its cache. In **Deploys → Trigger deploy**, choose the option that clears the cache.

## In development

**`STORYBLOK_PREVIEW_TOKEN is not set: showing published content`.**
Drafts return 404 and live editing is off. Add a preview token to `.env` and restart.

**`Story not found`.**
The address does not match a story. Without a preview token, it can also be a story that is not published.

**`Cannot restart nuxt`, or status 503 after editing `.env`.**
The automatic restart failed. Stop the server with `Ctrl+C` and start it again.

**Every page returns 500 with `pnpm dev-ssl`.**
Node does not trust the local certificate. Run `mkcert -install` and `pnpm cert`, then start again.

**The preview opens but does not change while you type.**
The page only follows the story that is open in the editor. Check that the preview shows that story, and that it was opened from the Visual Editor, not in a normal tab.

**The Visual Editor shows a blank page.**
Open `https://localhost:3000` in a normal tab first. If the browser warns about the certificate, run `mkcert -install`. If the page does not load, `pnpm dev-ssl` is not running.
