// https://nuxt.com/docs/api/configuration/nuxt-config
// Drafts are only for `nuxt dev`, so a build never receives the preview token.
const storyblokPreviewToken = process.env.NODE_ENV === 'development' ? process.env.STORYBLOK_PREVIEW_TOKEN : ''
if (process.env.NODE_ENV === 'development' && !storyblokPreviewToken) {
  console.warn('[storyblok] STORYBLOK_PREVIEW_TOKEN is not set: showing published content, without drafts')
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-23',
  devtools: {
    enabled: true,

    timeline: {
      enabled: true
    }
  },
  site: {
    url: 'https://salescreations.com.br',
    name: 'SalesCreations',
    trailingSlash: true,
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1.0',
      title: 'Welcome to SalesCreations',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      ],
      script:[
        {
          // Sets the theme before the page appears.
          // The button that changes the theme uses app/composables/useTheme.js
          innerHTML: `
            (function() {
              var saved;
              try { saved = localStorage.getItem('theme') } catch (e) {}
              var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
              if (dark) document.documentElement.classList.add('dark');
            })();
          `,
        }
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@storyblok/nuxt',
  ],
  tailwindcss: {
    config: {
      // The module only scans the default Nuxt folders. Without this, classes used only in Storyblok blocks get no CSS
      content: { files: ['./app/storyblok/**/*.vue'] },
      // `dark:` classes work when <html> has the `dark` class, except in print
      darkMode: ['variant', '@media screen { &:is(.dark *) }'],
      theme: {
        extend: {
          // Background and text of each theme, defined in app/assets/css/main.css
          colors: {
            page: 'var(--color-page)',
            ink: 'var(--color-ink)',
          },
        },
      },
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: [
      { code: 'en', language: 'en', name: 'English', file: 'en.json' },
      { code: 'pt-br', language: 'pt-BR', name: 'Brazilian Portuguese', file: 'pt-br.json' },
    ],
    // The address decides the language: do not redirect visitors by browser language
    detectBrowserLanguage: false,
    // The texts contain HTML, such as links
    compilation: { strictMessage: false },
  },
  robots: {
    disallow: ['/*.gif', '/*.pdf', '/404.html', '/500.html'],
    allow: ['/', '/work/', '/about/', '/experiments/', '/photograph/', '/writing/'],
  },
  sitemap: {
    // One /sitemap.xml with both languages, instead of one file per language
    autoI18n: false,
  },
  storyblok: {
    // The client is created in app/plugins/storyblok.js, to keep the preview token on the server
    enableSudoMode: true,
    clientOptions: {
      accessToken: process.env.ACCESS_TOKEN_SB,
      region: 'eu',
    },
  },
  runtimeConfig: {
    // Server only. Anything inside `public` is sent to every visitor's browser.
    githubToken: process.env.GH_TOKEN,
    dribbbleToken: process.env.DRIBBBLE_TOKEN,
    unsplashKey: process.env.UNSPLASH_KEY,
    storyblokPreviewToken,
    public:  {
      storyblokDrafts: Boolean(storyblokPreviewToken),
      posthogKey: process.env.NUXT_PUBLIC_POSTHOG_KEY,
      posthogHost: process.env.NUXT_PUBLIC_POSTHOG_HOST,
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      // Without a trailing slash, like the links: both forms would write the same file twice
      routes: [
        '/',
        '/work',
        '/about',
        '/experiments',
        '/photograph',
        '/writing',
      ]
    }
  }
})