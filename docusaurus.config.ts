import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '做饭指南',
  tagline: '把厨房变成你的实验室 - 从零开始学做饭，30天养成烹饪好习惯',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.cook.ninthfeast.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // SEO metadata
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content: '做饭指南,烹饪教程,厨房新手,家常菜,学做饭,烹饪技巧,食谱大全,中餐教程,30天学做饭',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'author',
        content: 'lhqs',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'contact',
        content: 'lhqs.gu@gmail.com',
      },
    },
  ],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'lhqs', // Usually your GitHub org/user name.
  projectName: 'cook-guide', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    metadata: [
      {name: 'description', content: '做饭指南 - 从零开始学做饭的完整教程，包含30天厨房新手养成计划、基础烹饪知识、家常菜食谱大全。适合厨房新手和想提升烹饪技能的人群。'},
      {name: 'og:title', content: '做饭指南 - 把厨房变成你的实验室'},
      {name: 'og:description', content: '从零开始学做饭，30天养成烹饪好习惯。提供完整的烹饪教程、厨房技巧和家常菜食谱。'},
      {name: 'og:type', content: 'website'},
      {name: 'og:url', content: 'https://docs.cook.ninthfeast.com'},
      {name: 'og:image', content: 'https://docs.cook.ninthfeast.com/img/docusaurus-social-card.jpg'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:title', content: '做饭指南 - 把厨房变成你的实验室'},
      {name: 'twitter:description', content: '从零开始学做饭，30天养成烹饪好习惯'},
      {name: 'twitter:image', content: 'https://docs.cook.ninthfeast.com/img/docusaurus-social-card.jpg'},
    ],
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '做饭指南',
      logo: {
        alt: 'Cook Guide Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '文档',
        },
        {
          to: '/docs/基础知识/厨房新手30天养成计划',
          label: '30天养成',
          position: 'left',
        },
        {
          to: '/docs/批量上线SOP',
          label: '批量上线SOP',
          position: 'left',
        }
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {
              label: '快速起步',
              to: '/docs',
            },
          ],
        },
        {
          title: 'SOP',
          items: [
            {
              label: '导入说明',
              to: '/docs/批量上线SOP',
            },
          ],
        },
        {
          title: '更多',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/facebook/docusaurus',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} 做饭指南`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
