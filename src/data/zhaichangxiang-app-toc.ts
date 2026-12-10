const groups = [
  {
    title: "项目概述", english: "Overview",
    chapters: [
      { slug: "设计起点让操作服务于沟通", text: "背景介绍", english: "Background" },
      { slug: "从-0-开始设计一款简单易用的产品", text: "我的职责", english: "My Role" },
    ],
  },
  {
    title: "调研分析", english: "Research",
    chapters: [
      { slug: "行业及用户分析", text: "行业及用户分析", english: "Industry & User Analysis" },
      { slug: "竞品分析", text: "竞品分析", english: "Competitor Analysis" },
    ],
  },
  {
    title: "设计路线", english: "Roadmap",
    chapters: [
      { slug: "根据调研结果进行风格探索", text: "视觉规范", english: "Visual Guidelines" },
      { slug: "设计原则和目标", text: "设计原则及目标", english: "Design Principles And Goals" },
      { slug: "产品迭代路径", text: "迭代路径", english: "Iteration Path" },
    ],
  },
  {
    title: "设计策略", english: "Strategy",
    chapters: [
      { slug: "架构革新增加易用性", text: "架构革新", english: "Architectural Innovation", legacySlugs: ["从方案到落地说明重构为什么值得做"] },
      {
        slug: "精简链路帮助决策", text: "精简链路", english: "Streamline Workflows",
        legacySlugs: ["让创建成为明确的起点", "让方案的区别被看见", "把基础出图与精细设置分开"],
      },
      { slug: "多端一致性提升体验", text: "多端一致", english: "Consistency Across Platforms" },
      { slug: "助力提效体现价值", text: "助力提效", english: "Boost Efficiency" },
    ],
  },
  {
    title: "结果与复盘", english: "Outcome",
    chapters: [
      { slug: "项目成果与价值", text: "最终成果", english: "Final Results" },
      { slug: "经验沉淀", text: "经验沉淀", english: "Lessons Learned", legacySlugs: ["交付与下一步"] },
    ],
  },
];

export const zhaichangxiangAppTocGroups = groups.map(({ title, chapters }) => ({
  title,
  items: chapters.map(({ english, ...chapter }) => chapter),
}));

export const zhaichangxiangAppChineseChapterLabels: Partial<Record<string, string>> = {
  "根据调研结果进行风格探索": "风格探索",
};

export const zhaichangxiangAppTocTranslations = Object.fromEntries(groups.flatMap(({ title, english, chapters }) => [
  [title, english],
  ...chapters.map(chapter => [chapter.text, chapter.english]),
]));
