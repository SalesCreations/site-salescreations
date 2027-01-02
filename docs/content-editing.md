# Edit and publish content

For whoever writes on the site, and for anyone setting up the editor.

## What you can edit

| Page | In the Visual Editor |
|---|---|
| Articles (`writing/…`) | Yes, with live preview |
| Projects (`work/…`) | Yes, with live preview |
| About | The blocks below the introduction, such as skills and timeline |
| Home, Experiments, Photograph | They open, but their text is in `i18n/locales/*.json` |

These are changed in the code, not in Storyblok:

- **Résumé.** Replace `public/cv-rafael-en.pdf` and keep the name. The button on the About page opens this file in both languages; nothing links to `cv-rafael-pt-br.pdf`.
- **Title and description in search results**, for every page except articles and projects. They are in `useHead`, in each file of `app/pages/`, and are in English for both languages.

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
   pnpm cert
   ```

3. Start the site over HTTPS:

   ```bash
   pnpm dev-ssl
   ```

4. In Storyblok, open **Settings → Visual Editor** and set the preview URL to `https://localhost:3000/`.

If a story opens the wrong page, set its **Real path** in the editor's **Config**. For example, `home` needs `/` and `pt-br/home` needs `/pt-br/`.

## Publish

1. Click **Publish** in Storyblok.
2. Deploy the site. Pages are built during the deploy, so publishing alone does not change them. See [Environment and deploy](environment-and-deploy.md#publish-content-automatically).

## What each field does

The names are the ones in Storyblok. If you rename a field there, the site stops showing it.

**Article**

| Field | Where it appears |
|---|---|
| `title` | Lists, page and search results |
| `intro` | Lists and search results, not on the article page |
| `image` | Top of the article, and the preview when the link is shared |
| `article` | The text |
| `tags` | Lists and article page |
| `portuguese` | Lists: 🇧🇷 when on, 🇬🇧 when off. It does not change the address |

The date is the first time the story was published, and editing does not change it. To change it, edit **First published date** in the story's settings. A translation should have the date of the original article. The lists show the most recent date first, and the home page shows only the first three articles.

The names of the tags are translated in `tagNames`, in `i18n/locales/*.json`. If you add an option to the `tags` field in Storyblok, add its name to both files: until then, the site shows the value as it is in Storyblok.

Comments appear below the text and are moderated in the repository's **Discussions** tab on GitHub. If you change an article's slug or folder, its comments stop appearing: rename the discussion to the new address and replace the `sha1` value in its text, as [giscus explains](https://github.com/giscus/giscus/blob/main/ADVANCED-USAGE.md).

**Project**

| Field | Where it appears |
|---|---|
| `title`, `year` | Lists and page |
| `type`, `thumbnail` | Lists |
| `resume` | Lists and search results, not on the project page |
| `cover`, `company`, `team`, `tool`, `role` | Top of the page |
| `new_content` | The text |
| `metaImage` | The preview when the link is shared |

**YouTube and Spotify blocks** show the address in an iframe as it is, so use the one from **Share → Embed** (`https://www.youtube.com/embed/…`), not the one from the browser.

## Where a story must be

The folder decides the address and the language:

| Folder | Address |
|---|---|
| `writing/` | `/writing/<slug>` |
| `pt-br/writing/` | `/pt-br/writing/<slug>` |
| `work/` | `/work/<slug>` |
| `pt-br/work/` | `/pt-br/work/<slug>` |

- **A folder's start page is not listed.** The lists show every other story in the folder.
- **Portuguese projects are not listed.** `/pt-br/work` lists the English projects, so nothing links to `pt-br/work/…` and those pages are not built.
- **Lists show one page of results.** They do not ask Storyblok for more, so a folder that outgrows its default page size (25 stories) needs pagination in the code.
