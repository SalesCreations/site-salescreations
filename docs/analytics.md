# Analytics and experiments

For anyone who wants to know what visitors do, or to test a change with part of them.

| I want to… | Tool | Where it is |
|---|---|---|
| See visits, and who opens the résumé | PostHog | `app/plugins/posthog.client.ts` |
| Show a variation of a page to some visitors | VWO | Inline script in `nuxt.config.js` |

## What PostHog receives

| Event | When |
|---|---|
| `$pageview` | The site opens, and each time a page finishes loading |
| `open_my_resume` | Someone clicks the résumé button on the About page |

PostHog's own defaults also apply, such as automatic click capture, because the plugin does not turn them off.

It starts only when `NUXT_PUBLIC_POSTHOG_KEY` is set. Leave the key empty in `.env` to keep your own visits out of the numbers: with it, `pnpm dev` also sends events.

## Record a new event

PostHog exists only in the browser, and only when there is a key. Keep the `?.`, or the page breaks without it. Copy `app/components/banners/BannerCta.vue`:

```js
const { $posthog } = useNuxtApp()
const onClick = () => $posthog?.capture('event_name')
```

Add the event to the table above. Do not send names, emails or other personal data.

## Open a page without VWO

VWO hides the page for up to 2 seconds while it loads. To check whether it causes a problem, add `?__vwo_disable__` to the address.
