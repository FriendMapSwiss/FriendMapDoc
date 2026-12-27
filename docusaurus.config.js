// @ts-check
// FriendMap – Benutzerhandbuch (Docusaurus, zweisprachig de/en, GitHub Pages).
// Inhalt liegt direkt in docs/ (Deutsch) und i18n/en/ (Englisch).

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'FriendMap',
  tagline: 'Dein Adressbuch mit Beziehungen, Karte und Stammbaum',
  favicon: 'img/favicon.svg',

  url: 'https://friendmapswiss.github.io',
  baseUrl: '/FriendMapDoc/',
  organizationName: 'FriendMapSwiss',
  projectName: 'FriendMapDoc',
  trailingSlash: true,

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    localeConfigs: {
      de: { label: 'Deutsch' },
      en: { label: 'English' },
    },
  },

  markdown: { format: 'md' },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/FriendMapSwiss/FriendMapDoc/tree/main/',
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        docsRouteBasePath: '/',
        indexBlog: false,
        language: ['de', 'en'],
        hashed: 'filename',
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcut: true,
        searchBarShortcutHint: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
      navbar: {
        title: 'FriendMap',
        logo: { alt: 'FriendMap', src: 'img/logo.svg' },
        items: [
          { to: '/getting-started', label: 'Erste Schritte', position: 'left' },
          { to: '/contacts', label: 'Kontakte', position: 'left' },
          { to: '/relationships-tree', label: 'Stammbaum', position: 'left' },
          { type: 'localeDropdown', position: 'right' },
          { href: 'https://friendmap.ch', label: 'friendmap.ch', position: 'right' },
          { href: 'https://github.com/FriendMapSwiss/FriendMapDoc', label: 'GitHub', position: 'right' },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'FriendMap',
            items: [
              { label: 'Zur App', href: 'https://friendmap.ch' },
              { label: 'App herunterladen', href: 'https://friendmap.ch/app' },
            ],
          },
          {
            title: 'Handbuch',
            items: [
              { label: 'Erste Schritte', to: '/getting-started' },
              { label: 'Sicherheit', to: '/security' },
            ],
          },
          {
            title: 'Rechtliches',
            items: [
              { label: 'Datenschutz', href: 'https://friendmap.ch/datenschutz' },
              { label: 'Impressum', href: 'https://friendmap.ch/impressum' },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} FriendMap`,
      },
    }),
};

module.exports = config;
