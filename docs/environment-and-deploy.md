# Environment and deploy

## Variables

| Variable | Used for | Visible to visitors | `.env` | Netlify |
|---|---|---|---|---|
| `ACCESS_TOKEN_SB` | Published content. Storyblok token of type **public** | Yes | Required | Required |
| `STORYBLOK_PREVIEW_TOKEN` | Drafts. Storyblok token of type **preview** | No | For the Visual Editor | **Do not set** |
| `GH_TOKEN` | Pinned repositories. Fine-grained, read-only, public repositories | No | Optional | Yes |
| `DRIBBBLE_TOKEN` | Dribbble shots. OAuth access token | No | Optional | Yes |
| `UNSPLASH_KEY` | Unsplash photos. Access key, not the secret key | No | Optional | Yes |
| `NUXT_PUBLIC_POSTHOG_KEY` | Analytics | Yes | Optional | Yes |
| `NUXT_PUBLIC_POSTHOG_HOST` | Analytics address | Yes | Optional | Yes |

In Netlify, mark only the variables that visitors cannot see as **secret**. The public ones appear in the pages on purpose, and Netlify's secret scanning can block a deploy that contains a value marked as secret.

Restart the dev server after changing `.env`.

## Deploy

Netlify deploys `main` to production and creates a preview for each pull request. The build command and folder are in `netlify.toml`, which replaces the values in the Netlify dashboard. Node comes from `.nvmrc` and pnpm from `packageManager` in `package.json`.

GitHub, Dribbble, Unsplash, Goodreads and Storyblok are read **during the build**. To show new content, or to apply a new key, run a new deploy: **Deploys → Trigger deploy**.

After a deploy, check `/experiments` and `/photograph`. A rejected key does not fail the build; it leaves the section empty. The Goodreads section needs no key, and disappears when no book is found.

## Publish content automatically

To deploy when someone publishes in Storyblok, create a **build hook** in Netlify and add its URL as a Storyblok webhook for published stories. Treat the URL as a secret: anyone who has it can start deploys.

## Get a Dribbble token

Dribbble does not show the access token in its settings. It has to be generated:

1. Get the Client ID and Client Secret of your app at <https://dribbble.com/account/applications>.
2. Open `https://dribbble.com/oauth/authorize?client_id=<CLIENT_ID>&scope=public` and authorize it.
3. Copy the `code` from the address you are sent to.
4. Exchange it. This command (zsh, macOS) asks for the three values and copies the token without showing it:

   ```bash
   read "ID?Client ID: "; read -s "SECRET?Client Secret: "; echo; read "CODE?Code: "; printf 'client_id=%s&client_secret=%s&code=%s' "$ID" "$SECRET" "$CODE" | curl -s https://dribbble.com/oauth/token -d @- | python3 -c 'import sys,json,subprocess; d=json.load(sys.stdin); t=d.pop("access_token",None); subprocess.run(["pbcopy"],input=t.encode()) if t else None; print("Token copied" if t else d)'; unset ID SECRET CODE
   ```

## If a private key leaks

Removing it from the code is not enough. Revoke it at the provider, create a new one, update Netlify and `.env`, and deploy.
