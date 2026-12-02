import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const siteName = process.env.DOCUSAURUS_CURRENT_LOCALE === 'ja' ? 'ビエルタ' : 'Viwelta';

const config: Config = {
  title: siteName,
  favicon: 'img/favicon.png',
  tagline: 'Make Safari work your way.',
  url: process.env.SITE_URL ?? 'https://viwelta.batako.net',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja'],
    localeConfigs: {en: {label: 'English'}, ja: {label: '日本語'}},
  },
  headTags: [
    {tagName: 'script', attributes: {src: '/locale.js', defer: 'true'}},
    {
      tagName: 'script',
      attributes: {
        async: 'true',
        src: 'https://www.googletagmanager.com/gtm.js?id=GTM-T9BZLBV8',
      },
    },
    {
      tagName: 'script',
      attributes: {},
      innerHTML: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
    },
  ],
  presets: [
    ['classic', {
      docs: {
        sidebarPath: './sidebars.ts',
        includeCurrentVersion: false,
        lastVersion: '1.0',
        versions: {
          '1.0': {label: '1.0', path: ''},
        },
      },
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    } satisfies Preset.Options],
  ],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'Viwelta',
      items: [
        {type: 'docSidebar', sidebarId: 'guideSidebar', label: 'User guide', position: 'left'},
        {href: 'https://playground.viwelta.batako.net/', label: 'Tutorials', position: 'left', target: '_blank', rel: 'noopener noreferrer'},
        {to: '/support', label: 'Support', position: 'left'},
        {type: 'docsVersionDropdown', position: 'right'},
        {type: 'localeDropdown', position: 'right', queryString: '?persistLocale=true'},
      ],
    },
    footer: {
      style: 'dark',
      links: [{title: 'Viwelta', items: [
        {label: 'User guide', to: '/docs/intro'},
        {label: 'Support', to: '/support'},
        {label: 'Privacy policy', to: '/privacy'},
      ]}],
      copyright: `Copyright © ${new Date().getFullYear()} Batako Studio`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
