# Edit and publish content

For whoever writes on the site, and for anyone setting up the editor.

## What you can edit

| Page | In the Visual Editor |
|---|---|
| Articles (`writing/…`) | Yes, with live preview |
| Projects (`work/…`) | Yes, with live preview |
| About | The blocks below the introduction, such as skills and timeline |
| Home, Experiments, Photograph | They open, but their text is in `assets/locales/*.json` |

## Preview drafts on your computer

Drafts are only visible while the site runs on your machine. The deployed site always shows published content.

1. In Storyblok, open **Settings → Access Tokens** and get two tokens: one **public** and one **preview**. Add them to `.env`:

   ```
   ACCESS_TOKEN_SB=<public token>
   STORYBLOK_PREVIEW_TOKEN=<preview token>
   ```

2. Create the HTTPS certificate once. Storyblok only loads the preview over HTTPS. This needs [mkcert](https://github.com/FiloSottile/mkcert).

   ```bash
   mkcert -install
   yarn cert
   ```

3. Start the site over HTTPS:

   ```bash
   yarn dev-ssl
   ```

4. In Storyblok, open **Settings → Visual Editor** and set the preview URL to `https://localhost:3000/`.

If a story opens the wrong page, set its **Real path** in the editor's **Config**. For example, `home` needs `/` and `pt-br/home` needs `/pt-br/`.

## Publish

1. Click **Publish** in Storyblok.
2. Deploy the site. Pages are built during the deploy, so publishing alone does not change them. See [Environment and deploy](environment-and-deploy.md#publish-content-automatically).

## Where a story must be

The folder decides the address and the language:

| Folder | Address |
|---|---|
| `writing/` | `/writing/<slug>` |
| `pt-br/writing/` | `/pt-br/writing/<slug>` |
| `work/` | `/work/<slug>` |
| `pt-br/work/` | `/pt-br/work/<slug>` |

- **Keep each folder's start page first.** The lists skip the first story they receive, assuming it is the start page. If another story comes first, it disappears from the list.
- **Portuguese projects are not listed.** `/pt-br/work` lists the English projects, so nothing links to `pt-br/work/…` and those pages are not built.
- **Lists show one page of results.** They do not ask Storyblok for more, so a folder that outgrows its default page size (25 stories) needs pagination in the code.
