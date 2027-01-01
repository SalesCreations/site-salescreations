![cover-salescreations](https://res.cloudinary.com/www-salescreations-com-br/image/upload/v1631837402/cover.png)
# Sales//Creations Website

[![Netlify Status](https://api.netlify.com/api/v1/badges/bd977458-27e5-40a0-8724-20f957260039/deploy-status)](https://app.netlify.com/sites/salescreations/deploys)

The portfolio and blog of Rafael Sales, product designer and front-end developer, in English and Brazilian Portuguese: **[salescreations.com.br](https://salescreations.com.br/)**.

It exists to solve three problems:

- **Publish without touching code.** Articles, projects and the résumé sections are written in a visual editor, with a live preview of the real page.
- **Keep the portfolio current.** Pinned GitHub repositories, Dribbble shots, Goodreads books and Unsplash photos are collected on every deploy, so nobody copies them by hand.
- **Stay fast and safe in a public repository.** Visitors get static pages, and private API keys never reach their browser.

## Run it locally

You need the Node version in `.nvmrc`, [pnpm](https://pnpm.io/installation) 11 and one Storyblok token of type **public**.

```bash
nvm use
pnpm install
cp .env.example .env   # fill in ACCESS_TOKEN_SB
pnpm dev
```

Open <http://localhost:3000>. Only `ACCESS_TOKEN_SB` is required: without the other keys, their sections are empty and the rest of the site works.

To preview unpublished content in the Storyblok Visual Editor, follow [Edit and publish content](docs/content-editing.md).

## Documentation

| I want to… | Read |
|---|---|
| Write, preview or publish an article or project | [Edit and publish content](docs/content-editing.md) |
| Set a key, or deploy | [Environment and deploy](docs/environment-and-deploy.md) |
| Understand how the site works, and why | [Architecture](docs/architecture.md) |
| See what visitors do, or test a variation | [Analytics and experiments](docs/analytics.md) |
| Fix something that broke | [Troubleshooting](docs/troubleshooting.md) |
| Ask an AI agent for a change | [Ask an AI agent for a change](docs/working-with-agents.md) |
| Know the rules for changing the code | [AGENTS.md](AGENTS.md) |
