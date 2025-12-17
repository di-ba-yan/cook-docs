import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';

import styles from './index.module.css';

const spotlight = [
  {
    title: '基础知识',
    description: '厨房装备、常备清单与30天养成计划，帮助零基础快速开伙。',
    href: '/docs/基础知识/厨房新手30天养成计划',
    tag: '打底',
  },
  {
    title: '烹饪技法',
    description: '刀工、火候、调味的核心原理，短时间内抬升菜品水准。',
    href: '/docs/烹饪技法/刀工技巧',
    tag: '技法',
  },
  {
    title: '食材处理',
    description: '肉禽海鲜、蔬菜豆类的处理 SOP，减少踩坑，提升稳定度。',
    href: '/docs/食材处理/肉类处理',
    tag: '食材',
  },
  {
    title: '菜系菜谱',
    description: '家常菜、地方菜与国际料理的精选配方，够你吃上一整年。',
    href: '/docs/菜系菜谱/中餐/家常菜',
    tag: '菜谱',
  },
  {
    title: '营养与安全',
    description: '营养搭配、食品安全和特殊饮食需求，吃得好也吃得安心。',
    href: '/docs/营养与安全/营养搭配原则',
    tag: '健康',
  },
  {
    title: '专题制作',
    description: '面点、烘焙、腌制等专题攻略，直接复用成熟流程。',
    href: '/docs/专题制作/面食制作大全',
    tag: '专题',
  },
];

const sopSteps = [
  {title: '准备依赖', detail: 'pnpm install'},
  {title: '导入 Markdown', detail: 'pnpm import-docs -- --source ../../lhqs-docs/做饭指南'},
  {title: '本地预览', detail: 'pnpm start'},
  {title: '构建上线', detail: 'pnpm build'},
];

export default function Home(): React.ReactElement {
  const siteUrl = 'https://docs.cook.ninthfeast.com';
  const pageTitle = '做饭指南 - 把厨房变成你的实验室';
  const pageDescription = '做饭指南｜一站式的烹饪知识库，覆盖基础、技法、食材、菜谱、营养与安全。从零开始学做饭，30天养成烹饪好习惯，适合厨房新手和想提升烹饪技能的人群。';

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '做饭指南',
    url: siteUrl,
    description: pageDescription,
    author: {
      '@type': 'Person',
      name: 'lhqs',
      email: 'lhqs.gu@gmail.com',
    },
    inLanguage: 'zh-CN',
    keywords: '做饭指南,烹饪教程,厨房新手,家常菜,学做饭,烹饪技巧,食谱大全,中餐教程,30天学做饭',
  };

  return (
    <Layout
      title={pageTitle}
      description={pageDescription}
    >
      <Head>
        <meta name="keywords" content="做饭指南,烹饪教程,厨房新手,家常菜,学做饭,烹饪技巧,食谱大全,中餐教程,30天学做饭,营养搭配,食品安全" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:locale" content="zh_CN" />
        <link rel="canonical" href={siteUrl} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData)}} />
      </Head>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroGlow} />
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <p className={styles.eyebrow}>Cook Lab · Knowledge Base</p>
              <h1 className={styles.title}>
                做饭指南
                <span>轻量又专业的厨房作战手册</span>
              </h1>
              <p className={styles.lead}>
                从备料、技法到菜谱与营养，所有 Markdown 一键上线。即使只用 15 分钟，也能找到今天要做的那道菜。
              </p>
              <div className={styles.actions}>
                <Link className={clsx('button button--lg', styles.primaryButton)} to="/docs">
                  浏览文档
                </Link>
                <Link className={clsx('button button--lg', styles.secondaryButton)} to="/docs/批量上线SOP">
                  批量上线 SOP
                </Link>
              </div>
              <div className={styles.metrics}>
                <div>
                  <strong>32</strong>
                  <span>篇精选内容</span>
                </div>
                <div>
                  <strong>6</strong>
                  <span>模块覆盖全流程</span>
                </div>
                <div>
                  <strong>15min</strong>
                  <span>找到/发布一份新指南</span>
                </div>
              </div>
            </div>
            <div className={styles.heroCard}>
              <div className={styles.heroCardHeader}>
                <div className={styles.pill}>今日推荐</div>
                <span>厨房灵感即时获取</span>
              </div>
              <ul className={styles.heroCardList}>
                <li>
                  <div>
                    <p className={styles.label}>快速开局</p>
                    <p>厨房新手 30 天养成计划</p>
                  </div>
                  <Link to="/docs/基础知识/厨房新手30天养成计划">查看</Link>
                </li>
                <li>
                  <div>
                    <p className={styles.label}>今晚吃什么</p>
                    <p>100 道家常菜大全</p>
                  </div>
                  <Link to="/docs/菜系菜谱/中餐/100道家常菜大全">查看</Link>
                </li>
                <li>
                  <div>
                    <p className={styles.label}>安全优先</p>
                    <p>食品安全知识速览</p>
                  </div>
                  <Link to="/docs/营养与安全/食品安全知识">查看</Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>模块化索引</p>
            <div>
              <h2>从基础到进阶，挑一条轨道出发</h2>
              <p className={styles.muted}>每个模块都对应一组经过整理的 Markdown，点击即可进入。</p>
            </div>
          </div>
          <div className={styles.grid}>
            {spotlight.map((item) => (
              <Link className={styles.card} to={item.href} key={item.title}>
                <div className={styles.cardTag}>{item.tag}</div>
                <div className={styles.cardBody}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className={styles.cardFooter}>
                  <span>进入</span>
                  <span className={styles.arrow}>→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="sop" className={clsx(styles.section, styles.sop)}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>批量上线 SOP</p>
            <div>
              <h2>3 分钟把 Markdown 上到 Docusaurus</h2>
              <p className={styles.muted}>
                import 脚本会自动清空 docs 目录、加上 frontmatter 与 slug。只需要更换 source 路径即可复用到其他知识库。
              </p>
            </div>
          </div>
          <div className={styles.sopGrid}>
            {sopSteps.map((step) => (
              <div className={styles.stepCard} key={step.title}>
                <p className={styles.stepTitle}>{step.title}</p>
                <code className={styles.code}>{step.detail}</code>
              </div>
            ))}
            <div className={styles.callout}>
              <p className={styles.eyebrow}>提示</p>
              <p>
                想换一批文档？运行 <code>pnpm import-docs -- --source [你的路径]</code>{' '}
                ，sidebar 会跟随文件夹结构自动生成。
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
