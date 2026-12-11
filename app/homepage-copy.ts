import type { Metadata } from 'next';

export const localePaths = { en: '/', 'zh-CN': '/zh/' } as const;
export type Locale = keyof typeof localePaths;

export const homepageCopy = {
  en: {
    title: 'Wei Liu · 刘威 | HKUST(GZ)',
    description:
      'Wei Liu is a research assistant at HKUST(GZ) and expects to begin a PhD in Artificial Intelligence in January 2027.',
    skip: 'Skip to content',
    sectionNav: 'Page sections',
    languageNav: 'Language',
    nav: ['About', 'Experience', 'Publications', 'Education', 'Honors'],
    headings: [
      'Research Experience',
      'Publications',
      'Education',
      'Honors & Awards',
    ],
    name: 'Wei Liu',
    alternateName: '刘威',
    email: 'Email',
    scholar: 'Google Scholar',
    institutions: [
      'HKUST(GZ)',
      'Central South University',
      'Northeastern University',
      'Dalian Polytechnic University',
    ],
    researchAssistant: 'Research Assistant',
    currentRole: 'Research Assistant since August 2026',
    centralSouthDates: 'May–Aug 2025',
    projects: [
      [
        'Visual Perception and Whole-Body Control for Humanoid Tennis',
        'Aug 2026–Present',
      ],
      ['Autonomous Elevator Button Pressing', 'Dec 2025–Jan 2026'],
      ['Safety Control for Stochastic Systems', 'Sep–Nov 2025'],
    ],
    paperCount: (count: number) => `${count} journal articles`,
    paper: 'Paper',
    publisherPage: 'Publisher page',
    education: [
      [
        'Expected start: Jan 2027',
        'PhD in Artificial Intelligence, advised by Prof. Junwei Liang',
      ],
      ['Sep 2023–Jun 2026', 'Master’s degree in Control Engineering'],
      ['Sep 2018–Jun 2022', 'Bachelor’s degree in Automation'],
    ],
    backToTop: 'Back to top ↑',
  },
  'zh-CN': {
    title: '刘威 · Wei Liu | 香港科技大学（广州）',
    description:
      '刘威现为香港科技大学（广州）研究助理，预计于 2027 年 1 月入学攻读人工智能博士学位。',
    skip: '跳转至正文',
    sectionNav: '页面导航',
    languageNav: '语言',
    nav: ['关于我', '研究经历', '发表论文', '教育经历', '荣誉奖励'],
    headings: ['研究经历', '发表论文', '教育经历', '荣誉与奖励'],
    name: '刘威',
    alternateName: 'Wei Liu',
    email: '邮箱',
    scholar: '谷歌学术',
    institutions: [
      '香港科技大学（广州）',
      '中南大学',
      '东北大学',
      '大连工业大学',
    ],
    researchAssistant: '研究助理',
    currentRole: '研究助理（2026 年 8 月至今）',
    centralSouthDates: '2025 年 5 月至 8 月',
    projects: [
      ['人形机器人网球击球的视觉感知与全身控制', '2026 年 8 月至今'],
      ['机器人自主按压电梯按钮', '2025 年 12 月至 2026 年 1 月'],
      ['随机系统安全控制', '2025 年 9 月至 11 月'],
    ],
    paperCount: (count: number) => `${count} 篇期刊论文`,
    paper: '查看论文',
    publisherPage: '出版商页面',
    education: [
      ['预计 2027 年 1 月入学', '人工智能博士，导师梁俊卫教授'],
      ['2023 年 9 月至 2026 年 6 月', '控制工程硕士'],
      ['2018 年 9 月至 2022 年 6 月', '自动化学士'],
    ],
    backToTop: '返回顶部 ↑',
  },
} as const;

export const awards = [
  ['Outstanding Graduate of Liaoning Province', '辽宁省优秀毕业生', '2026'],
  ['National Scholarship', '国家奖学金', '2024, 2025'],
  ['First-class Academic Scholarship', '一等学业奖学金', '2019, 2024, 2025'],
  ['Second-class Academic Scholarship', '二等学业奖学金', '2023'],
  [
    'Interdisciplinary Contest in Modeling · Meritorious Winner',
    '美国大学生交叉学科建模竞赛优秀奖（Meritorious Winner）',
    '2021',
  ],
  [
    'Liaoning Physics Academic Competition · First Prize',
    '辽宁省物理学术竞赛一等奖',
    '2019',
  ],
  [
    'Liaoning Physics Experiment Competition · First Prize',
    '辽宁省物理实验竞赛一等奖',
    '2019',
  ],
  [
    'National College Mathematics Competition · Third Prize',
    '全国大学生数学竞赛三等奖',
    '2019',
  ],
  [
    'Liaoning Electronic Design Competition · Second Prize (Flight Control)',
    '辽宁省电子设计竞赛二等奖（飞行控制）',
    '2019',
  ],
] as const;

export function getHomepageMetadata(locale: Locale): Metadata {
  const { title, description } = homepageCopy[locale];
  return {
    title,
    description,
    metadataBase: new URL('https://willliu322.github.io/'),
    alternates: {
      canonical: localePaths[locale],
      languages: { ...localePaths, 'x-default': localePaths.en },
    },
    icons: { icon: '/favicon.svg' },
  };
}
