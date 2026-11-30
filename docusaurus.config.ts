import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Viwelta',
  favicon: 'img/mark.svg',
  tagline: 'Safari を、自分の使いやすい形に。',
  // 公開先が決まったら SITE_URL を設定してください。
  url: process.env.SITE_URL ?? 'https://example.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'ja', locales: ['ja']},
  presets: [
    ['classic', {
      docs: {
        sidebarPath: './sidebars.ts',
        lastVersion: '1.0',
        versions: {
          current: {label: '開発中', path: 'next'},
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
        {type: 'docSidebar', sidebarId: 'guideSidebar', label: '使い方', position: 'left'},
        {to: '/support', label: 'サポート', position: 'left'},
        {type: 'docsVersionDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [{title: 'Viwelta', items: [
        {label: '使い方', to: '/docs/intro'},
        {label: 'サポート', to: '/support'},
        {label: 'プライバシーポリシー', to: '/privacy'},
      ]}],
      copyright: `Copyright © ${new Date().getFullYear()} Viwelta`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
