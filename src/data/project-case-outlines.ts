import {
  zhaichangxiangAppChineseChapterLabels,
  zhaichangxiangAppTocGroups,
  zhaichangxiangAppTocTranslations,
} from "./zhaichangxiang-app-toc";

interface ProjectCaseChapter {
  slug: string;
  text: string;
  legacySlugs?: readonly string[];
}

interface ProjectCaseModule {
  title: string;
  english: string;
  chapters: (ProjectCaseChapter & { english: string })[];
}

export interface ProjectCaseOutline {
  groups: { title: string; items: ProjectCaseChapter[] }[];
  translations: Readonly<Record<string, string>>;
  chapterLabels?: Readonly<Partial<Record<string, string>>>;
}

const yiwoModules = [
  {
    title: "项目概述", english: "Overview",
    chapters: [
      { slug: "项目背景以及产品现状", text: "背景介绍", english: "Background" },
      { slug: "梳理问题就是提升易用性的过程", text: "我的职责", english: "My Role" },
    ],
  },
  {
    title: "调研分析", english: "Research",
    chapters: [
      { slug: "梳理完业务需求与反馈问题总结出三类主要问题", text: "问题梳理", english: "Problem Analysis" },
      { slug: "基于业务诉求拆解出设计方向", text: "设计方向", english: "Design Direction" },
    ],
  },
  {
    title: "设计策略", english: "Design Strategy",
    chapters: [
      { slug: "自适应布局与栅格系统", text: "栅格系统", english: "Grid System" },
      { slug: "构建一个轻量易用的设计系统", text: "设计系统", english: "Design System", legacySlugs: ["让素材配置有清晰的层次和效果参照", "用共同规则连接不同的工作任务"] },
      { slug: "导航轻量化设计信息降噪", text: "导航轻量化", english: "Simplified Navigation" },
      { slug: "方案管理优化提升操作效率", text: "方案管理", english: "Plan Management", legacySlugs: ["把高频操作放在目标旁边"] },
      { slug: "高效管理业务数据", text: "业务数据", english: "Business Reports" },
      { slug: "空状态页面", text: "情感化设计", english: "Emotional Design" },
    ],
  },
  {
    title: "成果展示", english: "Outcomes",
    chapters: [
      { slug: "最终页面", text: "最终页面", english: "Final Screens" },
      { slug: "收获用户及数据正向反馈", text: "收获反馈", english: "Feedback", legacySlugs: ["设计回顾"] },
    ],
  },
];

const websiteModules = [
  {
    title: "项目概述", english: "Overview",
    chapters: [
      { slug: "为宅畅想制作一个官网", text: "背景介绍", english: "Background", legacySlugs: ["为已有产品宅畅想制作一个官网"] },
      { slug: "让官网与产品呈现统一的品牌形象", text: "我的职责", english: "My Role" },
    ],
  },
  {
    title: "调研分析", english: "Research",
    chapters: [
      { slug: "让用户在最初几秒内理解产品并产生信任", text: "设计目标", english: "Design Goals" },
      { slug: "如何快速结合视觉来展现产品能力", text: "难点挑战", english: "Challenges", legacySlugs: ["如何用画面快速展现产品能力"] },
    ],
  },
  {
    title: "设计流程", english: "Design Process",
    chapters: [
      { slug: "把产品能力放进家装业务里", text: "网页结构", english: "Website Structure" },
      { slug: "科技感但不冰冷的设计语言", text: "视觉语言", english: "Visual Language", legacySlugs: ["智能但不冰冷的设计语言", "通过布局来平衡视觉效果和信息展示的需求", "在科技感中保留家居温度"] },
    ],
  },
  {
    title: "结果展示", english: "Results",
    chapters: [
      { slug: "从-figma-到代码像素级还原", text: "落地页", english: "Landing Page", legacySlugs: ["实际页面展示", "用画面解释场景用界面支撑能力"] },
      { slug: "重组图文布局延续多端体验", text: "移动端适配", english: "Mobile Layout", legacySlugs: ["移动端适配", "让视觉层级延续到行动与小屏"] },
      { slug: "以清晰的产品表达建立信任推动业务转化", text: "项目成果", english: "Project Outcomes", legacySlugs: ["项目成果与价值"] },
    ],
  },
  {
    title: "复盘总结", english: "Reflection",
    chapters: [
      { slug: "过程中的问题与解决", text: "问题解决", english: "Problem Solving" },
      { slug: "用清晰的阅读路径帮助用户理解产品", text: "经验与思考", english: "Lessons Learned", legacySlugs: ["经验与思考"] },
      { slug: "以真实操作与细节优化增强产品表现力", text: "遗憾与改进", english: "Improvements", legacySlugs: ["遗憾与改进方向", "交付与下一步"] },
    ],
  },
];

const wisporaModules: ProjectCaseModule[] = [
  {
    title: "项目概述", english: "Overview",
    chapters: [
      { slug: "把浏览中遇到的灵感留在手边", text: "产品介绍", english: "Product Introduction" },
      { slug: "收藏之后怎样才能再用起来", text: "为什么要做", english: "Why I Built It", legacySlugs: ["为什么要做"] },
    ],
  },
  {
    title: "创意构思", english: "Concept",
    chapters: [
      { slug: "把内容类型和查找线索分开", text: "需求分析", english: "Requirements" },
      { slug: "把添加留在网页上把整理放进工作台", text: "产品原型", english: "Prototype", legacySlugs: ["关于这个应用"] },
    ],
  },
  {
    title: "设计过程", english: "Design Process",
    chapters: [
      { slug: "先让一条收藏走完整个流程", text: "迭代路线", english: "Iteration Roadmap" },
      { slug: "把颜色和质感留给有意义的状态", text: "设计系统", english: "Design System" },
      { slug: "用动效说明操作到了哪一步", text: "动效", english: "Motion" },
      { slug: "先保存再补全信息", text: "收藏灵感", english: "Capture" },
      { slug: "同一批收藏可以换一种密度浏览", text: "浏览视图", english: "Browse Views" },
      { slug: "试着找一找不必打断手头工作", text: "查看使用", english: "Find and Reuse" },
      { slug: "给旧收藏一个再次出现的机会", text: "定期复习", english: "Review" },
    ],
  },
  {
    title: "工程开发", english: "Engineering",
    chapters: [
      { slug: "网页浮层和后台任务都要能处理失败", text: "遇到的问题", english: "Engineering Challenges", legacySlugs: ["遇到的挑战"] },
      { slug: "把测试放在最容易丢失的状态上", text: "测试修复", english: "Testing and Fixes" },
    ],
  },
  {
    title: "复盘总结", english: "Reflection",
    chapters: [
      { slug: "本地使用链路已经接通", text: "成果", english: "Outcomes" },
      { slug: "收藏变多之后仍然要能找得准", text: "难点挑战", english: "Remaining Challenges" },
      { slug: "用找回一条收藏来决定下一步", text: "经验总结", english: "Lessons Learned", legacySlugs: ["思考"] },
    ],
  },
];

function outlineFromModules(modules: ProjectCaseModule[]): ProjectCaseOutline {
  return {
    groups: modules.map(({ title, chapters }) => ({
      title,
      items: chapters.map(({ english, ...chapter }) => chapter),
    })),
    translations: Object.fromEntries(modules.flatMap(({ title, english, chapters }) => [
      [title, english],
      ...chapters.map(chapter => [chapter.text, chapter.english]),
    ])),
  };
}

export const projectCaseOutlines = new Map<string, ProjectCaseOutline>([
  ["Zhaichangxiang-App", {
    groups: zhaichangxiangAppTocGroups,
    translations: zhaichangxiangAppTocTranslations,
    chapterLabels: zhaichangxiangAppChineseChapterLabels,
  }],
  ["wispora", outlineFromModules(wisporaModules)],
  ["yiwo-admin", outlineFromModules(yiwoModules)],
  ["zhaichangxiang-website", outlineFromModules(websiteModules)],
]);
