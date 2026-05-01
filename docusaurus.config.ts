import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'declared-md',
  tagline: 'An open family of standards for self-hosted public profiles.',
  favicon: 'img/favicon.svg',

  url: 'https://declared-md.github.io',
  baseUrl: '/docs/',
  organizationName: 'declared-md',
  projectName: 'docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  future: {
    faster: {
      rspackBundler: true,
      rspackPersistentCache: false,
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/declared-md/docs/edit/main/',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: ['./src/css/fonts.css', './src/css/custom.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/og-default.svg',
    navbar: {
      title: 'declared-md',
      logo: {
        alt: 'declared-md logo',
        src: 'img/logo-dark.png',
        srcDark: 'img/logo-light.png',
        height: 24,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'docs',
        },
        {to: '/spec/overview', label: 'spec', position: 'left'},
        {to: '/cli/overview', label: 'cli', position: 'left'},
        {
          href: 'https://declared-md.github.io',
          label: 'directory',
          position: 'right',
        },
        {
          href: 'https://github.com/declared-md',
          label: 'github',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'standards',
          items: [
            {label: 'whoami.md', to: '/spec/whoami'},
            {label: 'whois.md', to: '/spec/whois'},
            {label: 'whatis.md', to: '/spec/whatis'},
          ],
        },
        {
          title: 'project',
          items: [
            {label: 'cli reference', to: '/cli/overview'},
            {label: 'architecture', to: '/architecture/overview'},
            {label: 'contributing', to: '/contributing'},
          ],
        },
        {
          title: 'links',
          items: [
            {label: 'directory', href: 'https://declared-md.github.io'},
            {label: 'github', href: 'https://github.com/declared-md'},
            {label: 'faq', to: '/faq'},
          ],
        },
      ],
      copyright: 'declared-md. MIT licensed.',
    },
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'json', 'markdown'],
    },
  } satisfies Preset.ThemeConfig,

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        docsRouteBasePath: '/',
      },
    ],
  ],
};

export default config;
