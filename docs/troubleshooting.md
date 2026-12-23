# Troubleshooting

Start from what you see.

## On the deployed site

**The repositories, shots or photos are empty.**
The API rejected the key or it is missing. Look in the deploy log for `[github-pins]`, `[dribbble-shots]` or `[unsplash-photos]` followed by `request failed with status`. Status 401 means the key is invalid. If the log shows nothing, the variable is not set for that deploy context. Fix it in Netlify and deploy again.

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

## In development

**`STORYBLOK_PREVIEW_TOKEN is not set: showing published content`.**
Drafts return 404 and live editing is off. Add a preview token to `.env` and restart.

**`Story not found`.**
The address does not match a story. Without a preview token, it can also be a story that is not published.

**`Cannot restart nuxt`, or status 503 after editing `.env`.**
The automatic restart failed. Stop the server with `Ctrl+C` and start it again.

**Every page returns 500 with `yarn dev-ssl`.**
Node does not trust the local certificate. Run `mkcert -install` and `yarn cert`, then start again.

**Article text appears and then disappears.**
The browser loaded two copies of the Storyblok SDK. Check that `@storyblok/vue` is still in `vite.optimizeDeps.include`, then delete `node_modules/.vite` and restart.

**The Visual Editor shows a blank page.**
Open `https://localhost:3000` in a normal tab first. If the browser warns about the certificate, run `mkcert -install`. If the page does not load, `yarn dev-ssl` is not running.
