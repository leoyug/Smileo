---
name: "Smileo V0.4.0"
description: "暖纸画布中的一条安静个人出版栏，把工作、写作与摄影收进同一套长期记录。"
colors:
  paper-canvas: "#f3eee8"
  pill-surface: "#fbf8f4"
  raised-surface: "#ebe4dc"
  primary-ink: "#262320"
  copy-ink: "#4e4943"
  muted-ink: "#65615c"
  faint-ink: "#817b74"
  border: "#d6cec5"
  quiet-line: "#d9d2ca"
  shadow-warm: "rgb(55 45 36 / 16%)"
  primary-accent: "#00a894"
  primary-accent-soft: "#cfe8e1"
typography:
  display:
    fontFamily: "Chill Jinshu Song Compact, PingFang SC, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "Chill Jinshu Song Compact, PingFang SC, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.015em"
  article-title:
    fontFamily: "New Spirit, Smileo Article Serif, Geist, PingFang SC, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: "3.5rem"
    letterSpacing: "0"
  resume-name:
    fontFamily: "Chill Jinshu Song Text, PingFang SC, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: "2.75rem"
  body:
    fontFamily: "Geist, PingFang SC, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.5rem"
    letterSpacing: "0"
  lead:
    fontFamily: "Geist, PingFang SC, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0"
  metadata:
    fontFamily: "Geist, PingFang SC, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Noto Sans SC, Microsoft YaHei, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0"
  detail-title:
    fontFamily: "Geist Mono, PingFang SC, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.3333
    letterSpacing: "-0.015em"
  mobile-detail-title:
    fontFamily: "Geist Mono, PingFang SC, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.1429
    letterSpacing: "-0.02em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.5rem"
    letterSpacing: "0"
rounded:
  xxs: "2px"
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  pill: "9999px"
spacing:
  1: "0.25rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  5: "1.25rem"
  6: "1.5rem"
  8: "2rem"
  12: "3rem"
  16: "4rem"
  20: "5rem"
  24: "6rem"
  32: "8rem"
components:
  button-primary:
    backgroundColor: "{colors.primary-ink}"
    textColor: "{colors.deep-canvas}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.75rem"
  button-secondary:
    backgroundColor: "{colors.pill-surface}"
    textColor: "{colors.primary-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "2.75rem"
  floating-navigation:
    backgroundColor: "{colors.pill-surface}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.pill}"
    padding: "1rem 1.5rem"
    width: "17.5rem"
    height: "3.5rem"
  project-card-visual:
    backgroundColor: "rgb(255 255 255 / 10%)"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.sm}"
    padding: "0.6875rem"
    height: "12.0625rem"
  input:
    backgroundColor: "{colors.pill-surface}"
    textColor: "{colors.primary-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 1rem"
    height: "2.75rem"
---

# Design System: Smileo V0.4.0

## Overview

**Creative North Star: "暖纸上的一条安静出版栏"**

V0.4.0 是一份在暖纸画布上自然展开、以中文原文和完整英文版本共同发布的个人出版物。它把工作、写作、摄影与个人履历放在同一条克制的阅读轴线上：内容先出现，界面退后，手写 Leo 标记留下作者温度。它以低饱和的纸张色、暖墨色和真实内容建立轻盈而可信的全站视觉世界。

系统的密度接近一份长期维护的私人刊物：正文安静、字号偏小、层级靠色阶和留白建立。全站只有一个 280×56px 图标胶囊导航，固定在屏幕底部持续提供方向；页面顶部不再重复文字导航。项目用真实内容图像形成有限的视觉停顿；摄影网格使用两种固定卡片比例，灯箱展示完整照片。

**Key Characteristics:**

- 带粉感的暖纸画布与微亮的胶囊表面，辅以青绿色的稀少状态色。
- 以 37rem（592px）内容栏为主轴，页面沿自然文档流纵向展开。
- 唯一的 280×56px 图标胶囊固定在屏幕底部，并为内容预留净空；导航与主要操作优先保持 44×44px 目标，紧凑控件按实施原则允许例外。
- 14px 中文正文与克制的中等字重标题，不靠巨型字制造层级。
- 手写 Leo 标记与 Figma 原作导航图标是身份资产，不用通用图标替代。
- 项目卡展示真实内容图像，摄影卡片使用固定比例，灯箱展示照片的完整比例。
- 移动端回到单列，以 44px 为默认交互目标，同时保留紧凑控件例外、可见焦点与 reduced-motion。

## Colors

色彩以一组带暖意的浅色中性层级为底；暖墨色负责阅读，青绿色只负责状态和细小强调。

### Primary

- **主色青绿：**主色 `#00a894`，用于焦点轮廓、少量状态、时间线节点、元数据强调与选择反馈；稀少才让它有效。
- **深绿余光：**`#14352f`，用于文字选择、局部柔和强调和低强度主色底，不承担大面积品牌铺色。

### Neutral

- **暖纸画布：**全站页面与浏览器主题色，是 V0.4.0 的默认世界。
- **浅纸胶囊：**固定底部导航、按钮、输入等需要独立操作表面的区域。
- **抬升纸灰：**局部结构、预览内部和需要轻微层级差的次级表面。
- **暖黑墨色：**主要标题、正文和高优先级图形。
- **关键次级文字：**导航、辅助说明、履历描述和其他仍需稳定阅读的次级信息使用 `muted-ink`。
- **可舍弃元数据：**日期、计数和最低优先级出版信息使用 `faint-ink`；它不能承载理解页面所必需的内容。
- **静默边线：**输入、卡片和分隔所需的最低对比结构线。

**The Paper Canvas Rule.** 暖纸画布是全站默认；通过轻微的纸色阶和留白，而不是大片纯白或卡片，建立结构。

**The Rare Accent Rule.** 青绿色只出现在状态、焦点与极少量元数据中，不用于大面积装饰或正文层级。

**The Theme Pair Rule.** 亮色是默认；深色模式是同一组语义 token 的重映射，不是简单反相。用户可在底部 dock 的偏好入口选择亮色、跟随系统或深色，选择只保存在本机。

**The Paper Neutral Rule.** V0.4.0 严格使用三层文字色：主文字 #262320、正文 #4e4943、说明与元数据 #817b74。页面不自行引入新的灰阶。

### Semantic Theme Map

颜色按角色维护，组件不得直接引用固定色值；完整的实时 token 列表与当前计算值以开发环境的 `/design-system` 为准。

| 层级 | 语义 token | 亮色 | 深色 |
| --- | --- | --- | --- |
| 基础表面 | `canvas` / `surface` / `surface-2` | `#f3eee8` / `#fbf8f4` / `#ebe4dc` | `#191918` / `#13120f` / `#232323` |
| 内容 | `ink` / `copy` / `muted` / `faint` | `#262320` / `#4e4943` / `#65615c` / `#817b74` | `#fafafa` / `#d0cecb` / `#808080` / `#808080` |
| 边界 | `line` / `line-subtle` / `leader` | `#d6cec5` / 线与 surface 的 55% 混合 / `#d9d2ca` | `#343331` / 线与 surface 的 55% 混合 / `#353231` |
| 强调 | `accent` / `accent-soft` | `#00a894` / `#cfe8e1` | `#00a894` / `#14352f` |
| 控件 | `control-idle` / `control-emphasis` / `control-selected` | `muted` / `ink` / `ink` | `muted` / `ink` / `ink` |

## Typography

**Display Font:** Chill Jinshu Song Compact（中文标题：Bold 用于大标题，Regular 用于小标题）
**Resume Name Font:** Chill Jinshu Song Text Regular（仅用于在线履历中的姓名）
**Body Font:** 全站默认 sans 使用 Geist Sans，中文字符回退到 PingFang SC 与系统中文 sans。
**Label/Mono Font:** 日期、代码、账号等结构化等宽信息使用 Geist Mono。

**Character:** 中文标题使用寒蝉宋体，Regular 与 Bold 分别承载小标题和大标题；中文正文维持系统无衬线；英文正文、列表、链接、项目说明、提示和履历文字使用 Geist Sans，日期与代码使用 Geist Mono，形成克制且清晰的字形对比。手写 Kaiti 字形只属于 Leo 标记和少量作者批注，不能扩展为界面字体。

### Hierarchy

- **Display**（中等字重，紧凑行高）：只用于少数最高层级表达，不作为每页必备英雄标题。
- **Page Title**（中等字重）：索引页和详情页标题；克制、可平衡换行。
- **Lead**（常规字重）：首页介绍与较重要的引导正文。
- **Body**（常规字重）：全站默认 14px 中文正文、列表和组件标题；基础行盒为 24px。
- **Metadata**（常规字重）：日期、年份、状态和说明；数字使用 tabular numerals 保持稳定。

**The Quiet Type Rule.** 重要性来自位置、字重、墨色和留白，不通过突然放大的字号、全大写或高对比装饰建立。

**The Mixed Script Rule.** 原先使用默认字体的地方优先使用自托管 Geist；不支持的字符或加载失败时按原字体栈回退到系统默认字体。

### 项目案例组件按 Figma 还原排版与配色

有明确 Figma 节点的项目案例展示组件，以该节点的图层属性为准。

1. **逐层读取字号和字重。** 分别核对主标题、副标题、正文和辅助文字。字号相同的文字也要单独核对字重，尤其是容易继承站点常规字重的副标题和正文。
2. **保留颜色的完整规格。** 核对每层文字和背景的色值、透明度与色彩空间。渐变还要核对方向、色标位置及叠加底色。原稿使用 Display P3 时，CSS 也使用 Display P3。
3. **按值复用 token。** 现有 token 与原稿值完全一致时直接复用。案例专属的排版或配色用组件专用语义 token 表达。
4. **在实际页面验收。** 用浏览器计算样式核对字号、字重和颜色，再将渲染结果与原稿并排检查。出现有意偏离时，在交付说明里写明具体图层、调整值和原因。

例如「宅畅想 App · 视觉规范」的主标题为 16 px / 600，副标题为 14 px / 300，正文为 12 px / 300。三个字号均正确时，继承了 400 字重的副标题和正文仍需修正。

案例组件的文字层级和配色本身就是项目展示的一部分，按原稿保留。
<!-- 2026-11-21: “这个组件内的字号与字重、颜色参考设计稿内，为什么你没有按照设计稿内的构建，给我个理由？” -->

### 项目案例中的设备截图

- **给带半透明圆角的设备截图加边框时，边框色必须铺到截图的透明边缘下方。** 在暗色背景和窄屏下检查四角是否连续。
  同色底让截图缩放后仍与边框连续接合，避免页面底色从交界处透出细线。
  <!-- 2026-11-24: “红框的地方为什么会有漏出的空白像素”“那应该怎么解决” -->

### 宅畅想 App 产品迭代时间线

三个圆的外径按 V1.0、V2.0、V3.0 分别为 128、144、164 px。桌面圆内以 V3.0 为基准。版本号为 20 px / 24 px，说明为 10 px / 12 px，日期为 8 px / 10 px，三段文字间距为 8 px。V1.0 和 V2.0 分别乘以 128/164（约 78.05%）和 144/164（约 87.80%）。调整第三个圆的排版时，在 `Direction.astro` 的 `.app-timeline` 更新对应的基准变量，前两个圆按比例继承。三段文案按各自阶段维护，行数按实际宽度处理。窄屏的说明和日期移到圆下，使用该布局的阅读字号。

重播按钮沿用 Figma `39954:6037` 的 12px 字号、16px 行高和右侧 16px 图标，图文间距为 4px。文字和图标默认使用 `--color-faint`，悬停或键盘聚焦时使用 `--color-copy`。

## Layout

37rem（592px）内容栏是首页、项目、写作、摄影、关于和页尾的主轴；照片灯箱根据 1440px、960px 与 480px 画板分别扩展。所有页面在 768px 以下使用 1rem（16px）移动端 gutter，并在视口内水平居中。

页面顶部不提供文字导航。唯一的 280×56px 图标胶囊以 40 层级固定在视口底部并水平居中，距视口底部恒定 24px。它在 DOM 中位于 skip link 之后、主内容之前，随后才是页脚，但固定定位使其不占据文档流。

正文仍依次自然向下展开，所有页面首段统一在顶部留 5rem（80px），主要章节之间使用 5rem 的呼吸距离。块末端滚动留白覆盖“56px dock + 24px 底部间隔 + 32px 呼吸距离”，页脚标记距页面底部保持 80px。

首页按照 Figma V0.3.2 依次呈现作者标记、三段介绍、最近写作、精选项目、摄影和联系方式，不在介绍后额外增加按钮。`/resume` 使用同一 37rem（592px）内容栏，依次编排介绍、联系入口、工作时间线、项目、三组技能和教育信息。

项目在可用宽度内采用两列，39.999rem 以下切为单列；摄影首页预览为三列，移动端仍保留三幅并缩短高度。完整摄影网格在 688px 以下切为使用全站 16px 移动端 gutter 的两列，沿用高、矮两种固定卡片比例并均衡分列。关于页的文字和相片在桌面并置、窄屏回到单列。文章与项目详情在 688px 以下使用方形封面和两列元数据；照片详情始终作为摄影页上的顶层灯箱出现。正文不因窄屏整体缩小。

当前 shipped 基线已完成桌面与 390px 手机终检，所有关键交互的 44px 最小目标均通过。

**The One Reading Axis Rule.** 默认页面只围绕 592px 中央阅读轴组织；宽栏必须由灯箱媒体的真实需要来证明。

**The Persistent Dock Rule.** 全站只有一个固定在屏幕底部的图标 dock；不得再增加顶部文字导航或把 dock 放回页面末尾。安全区、内容净空与滚动留白是这个固定控件不可分割的一部分。

## Elevation & Depth

系统以扁平和色调分层为默认。页面结构依靠画布、留白、低对比边线和图像自身建立，不给每段内容套卡片。阴影只用于确实抬升的表面：项目预览内部、胶囊导航与真正浮层。

### Shadow Vocabulary

- **Hairline：**单像素般的低对比轮廓，用于浅纸表面需要从画布中被识别时。
- **Card：**紧凑的双层暗影，只用于项目预览或明确独立的控件表面。
- **Float：**更深、更远的暗影，用于固定底部 dock 和真正浮层。

**The Flat-by-Default Rule.** 普通内容行、页面区块和摄影图像保持平面；只有操作层级或真实抬升关系可以使用阴影。

**The Top-Layer Rule.** 固定 dock 使用常规堆叠上下文中的 40 层级；原生 `dialog` 进入浏览器 top layer 后必须覆盖 dock，不通过继续抬高 dock 的 `z-index` 与模态层竞争。

## Shapes

形状语言由轻微裁切和明确操作轮廓组成。内容图像多用 0.25–0.5rem 的小圆角，常规容器最多使用 0.75rem；1rem 以上只属于大媒体裁切。导航、按钮和圆形控制使用完整胶囊，以区分“操作”与“内容”。

**The Content Before Container Rule.** 文章和项目索引优先使用开放内容行；只有媒体裁切、复杂操作或明确独立表面需要卡片容器。

## Components

### Buttons

- **Shape:** 44px 最小高度的完整胶囊，左右内边距 1rem。
- **Primary:** 暖黑表面配浅纸文字，用于明确主动作，并使用紧凑卡片阴影。
- **Secondary:** 浅纸胶囊表面、静默边线与暖黑文字，适合低声量动作。
- **Ghost:** 透明背景，保留同样的目标尺寸和点击反馈。
- **Hover / Focus:** 背景与位移使用快速平滑过渡；按下缩放至 0.97；键盘焦点始终显示 2px 主色轮廓和 3px offset。

### Cards / Containers

- **Project Card:** 两列媒体卡，视觉区展示真实项目图像；纸灰预览框只负责托住内容，不用抽象占位插画取代真实资料。
- **Content Row:** 文章和归档的默认表达；标题、可选摘要、点状 leader 与右侧日期形成一条开放的出版行，hover 只让正文向右移动 4px。
- **Photo Tile:** 图片本身就是表面，竖图使用高卡片、横图使用矮卡片并裁切填充；灯箱展示完整照片。不加厚边或卡片阴影。支持悬停的设备上，图片以 500ms 平滑放大至 1.02 倍并按稳定分布向左或向右旋转 1°；四个 9.6px 角标以 250ms 从外侧边缘滑入 8px 内缩位置并停在 60% 透明度。键盘焦点提供同等状态，reduced-motion 下保留角标显隐但取消空间位移、缩放与旋转。

### Inputs / Fields

- **Style:** 44px 最小高度，浅纸表面、静默边线、0.5rem 圆角和 0.7rem × 1rem 内边距。
- **Focus:** 使用全站青绿色焦点轮廓，不以移除 outline 换取视觉干净。

### Navigation

- **Fixed Dock:** 全站唯一导航是固定在屏幕底部、水平居中的 344×56px 浅纸图标胶囊；五个链接与偏好按钮均为 44×44px 圆形目标。
- **Placement:** dock 距视口底部恒定 24px，层级为 40；块末端滚动留白同步覆盖 dock 高度、间隔与呼吸距离。
- **Assets:** 必须直接使用 `public/assets/figma/nav-home.svg`、`nav-writing.svg`、`nav-projects.svg`、`nav-photos.svg` 与 `nav-about.svg` 的作者版本，不替换为图标库近似品。
- **State:** 默认图标保持低亮；hover、focus 与当前页恢复完整亮度。悬停底板为 44px 半透明圆，tooltip 使用浅纸表面、低对比纸灰描边、4px 圆角和柔和暖灰阴影；当前页以 3px 底部圆点标识。偏好按钮悬停显示“偏好”，点击后在上方打开设置面板；语言可在中文与 English 之间切换，当前语言显示为选中项；外观可选择亮色、跟随系统或深色。
- **Modal Relationship:** 原生照片 `dialog` 依靠浏览器 top layer 覆盖 dock；dock 不进入 top layer，也不提高到模态层之上。
- **Motion:** hover 不改变图标位置，只切换底板与 tooltip；所有状态尊重 reduced-motion。

### Language Versions

公开页面沿用中文稳定地址，英文版本在对应地址前增加 `/en/`，包含文章和项目案例的完整正文；导航、照片说明、可访问名称、页面标题与元数据同步使用当前语言，英文 RSS 位于 `/en/rss.xml`。两个版本在静态构建时复用相同组件、图片和章节 ID，不依赖在线翻译服务；关闭 JavaScript 仍可直接阅读英文地址的完整内容。

底部偏好面板提供中文与 English 单选控件，支持点击、键盘聚焦以及方向键、Home、End 选择；独立作品集在页头提供对应页面的语言入口。切换保留当前页面、查询参数和章节锚点，无锚点时恢复滚动位置。语言选择保存在本机浏览器，再次访问首页时恢复英文偏好；直接访问具体语言地址时以地址为准。浏览器存储不可用时仍可切换，但不会记录语言偏好和滚动位置。

英文版沿用既有颜色、字体角色、阅读栏和控件材质；标题允许自然换行，偏好面板按英文标签宽度展开并限制在移动视口内，不整体缩小正文来容纳译文。中英文关于页均遵守 592px 阅读栏上限，不因译文较长而放宽页面内容；英文头像等比例缩至 200px 宽（约 231px 高），文字自然换行，窄屏继续单列排列。

### Online Resume

`/resume` 是 592px 内容栏内的结构化在线履历，而不是下载页或宣传落地页。它从 `resume` content 读取并按介绍、联系胶囊、工作时间线、项目经验、三组技能和教育经历的顺序呈现；工作时间线按日期、公司名、职位纵向阅读，职位位于公司名下方并保持 8px 间距；技能卡片与教育经历使用浅纸胶囊同级的纸灰表面，并叠加低对比细密网点，建立履历末段的共同材质；桌面时间线和技能可以分栏，390px 等手机宽度自然收为单列，联系入口保持 44px 最小高度。

### Domain Detail Pages

文章详情按 Figma 节点 `11516:4282` 排版：592px 主栏、592×328px 封面和 12px 圆角，封面后留 32px。文章主标题与正文标题的中文使用寒蝉锦书宋 Bold，英文和数字使用 New Spirit Medium。主标题为 48px / 56px，副标题为 16px / 28px；标题、副标题和元数据之间各留 16px，元数据底部留 20px 并使用浅色边线。日期和阅读时长数字使用 Geist Mono。正文在元数据后留 32px，采用 14px / 26px；连续段落间距 8px，小标题为 20px / 28px，之前留 24px、之后留 8px。页脚在正文后留 80px，左侧为真实版权署名、右侧为 Figma 的 64×48px 签名。移动端标题改为 32px / 40px，内容两侧留 16px，封面保持横向比例；返回入口放在顶部留白中，目录和图片放大功能保留。

项目详情主标题沿用文章主标题的字体规则。项目详情保持既有封面、32px / 44px 标题和四列元数据结构，顶部同步为 80px；688px 以下封面切为方形、元数据为两列，内容和页脚使用 16px 移动端 gutter。

侧栏返回图标右缘与阅读栏左缘的空隙小于 40px 时，返回按钮移到页首并显示文字，距离页面顶部和首块内容各 40px。返回按钮跨过这一边界时以 250ms 平滑移动，减少动态效果时直接切换。宽度达到 1080px 且页面有目录时，目录与按钮文字一同显示。侧栏无目录时，按钮默认仅显示图标，鼠标悬停或键盘聚焦时在图标旁显示带实色底的提示气泡。

作品和文章详情的正文中，独立组件与相邻文字块之间留 24px，图片和图注作为一组排版。

宅畅想 App 的分组目录条目采用 13px 字号和 20px 行高。默认和选中状态均使用 Regular（400），当前章节通过颜色区分。目录跳转后，章节标题距视口顶部 64px。

- **会显著增加正文高度的长图，收起后恢复到本次展开前的阅读位置。** 这样读者从长图末尾收起时，可以接着原来的位置阅读。
  <!-- 2026-11-20: “收起以后，页面已经被滚动到很后面了，这个问题能解决吗” -->

### Static Photo Detail

照片详情使用原生 `dialog` 覆盖在原摄影页上，背景以 90% 暖黑墨色和 40px 模糊保留原页面语境。从摄影网格点击进入时，照片以单一共享元素图层从当前可见边界同步移动并放大，图层外框通过位置与真实宽高插值，由网格裁切比例连续变为照片完整比例，内部照片始终保持正确比例，不使用不同的横纵缩放；约 560ms 到达灯箱目标框。不继承缩略图的悬停缩放与旋转，也不使用双图层交叉淡化，避免额外缩小和闪屏。背景与模糊在 400ms 内渐入，底部参数从 260ms 起以 24ms 间隔依次出现，整体约 584ms 完成；直接访问照片地址时使用同节奏的居中放大替代，减少动态偏好下直接显示最终状态。1440px、960px、480px 画板分别使用 1280×778px、880×536px、432×268px 影像外框；下方公开元数据在窄屏自然换行。点击灯箱任意区域或按 `Esc` 关闭时，同一个照片图层会在约 400ms 内沿相同的宽高与位置路径直接缩回对应缩略图，不增加到达后的二次缩放，参数与背景同步退场，完成后再恢复原页面地址与位置；top-layer 灯箱完整覆盖固定导航。

### Leo Mark

手写 Leo 标记出现在首页开篇和页脚收束处，是全站唯一允许明显手写质感的身份元素。它保持原始比例和 4rem × 3rem 的呈现尺寸，不加底板或额外装饰。首页使用 `SignatureMark`，沿已确认笔顺以 1.5 秒自然节奏书写一次，进入首页与刷新时重播；边缘保留固定的轻微 Melt 纹理，减少动态效果时直接显示完整签名。颜色使用保留原资产色值的 `--color-signature`，尺寸继续由 `.hero__signature` 决定。页脚保持原静态签名。

首页首段在 Leo 前展示 Figma `42898:11681` 的头像，亮色使用彩色插画，暗色使用彩色网点图。头像使用带右下角避让的遮罩，离线显示 6px 灰色圆点，在线显示带光晕的 9px 青绿色标记，两种状态的中心位置一致。首页载入和打开灯箱时读取状态。头像为 22px，与姓名的文字行框居中对齐并一起换行，使用 30px 的点击区域作为行内控件例外。激活头像后打开 Figma `35463:33632` 的个人状态灯箱。视口宽度达到 720px 时，左侧排列拍立得、天气、社媒、状态、健身及时区与上海概略坐标，右侧动态列表独立滚动。低于 720px 时，动态移到状态区下方，在灯箱内统一滚动。单列首排距顶部 40px 并计入安全区，拍立得按可用宽度放大，天气卡收窄并与内容右边缘对齐。状态区并排时，左侧是状态和时区，右侧是健身。极窄时，按状态、健身、时区依次堆叠，时间和坐标在健身卡下方左右并排。拍立得使用高分辨率的发布裁切图。图钉按 Figma `35463:36123` 的约 25.3px 图像绘制，叠放扩散阴影、主体阴影与钉身阴影。拖动照片或按方向键时，照片绕固定图钉旋转。快速松手后照片带阻尼继续转动，碰到视口边缘或其他模块即停。按 Home 复位，减少动态效果时松手即停。点击模块外的空白处可关闭灯箱，指针显示为手形。时钟按 UTC+8 显示，在灯箱可见时按分钟更新数字与时分针，秒针每秒走动。时钟与地球线条按稿件使用 50% 不透明度，秒针为 0.5px，长度比分针多 1px。动态显示最近五条公开内容，以北京时间按年月分组，年月标题使用低对比色，左侧等宽日期列以静态文字显示日和时间。标题旁的「查看更多」以 12px / 18px 显示并进入归档。宽布局的有封面链接卡固定为 100px 高，保留一行域名和最多三行标题与摘要，其中标题最多两行，封面在右侧。无封面的链接卡随内容撑开，标题最多两行，摘要最多一行。当动态内容区不足 23rem 时，封面移到顶部，卡片按内容自然撑开，标题完整展示，摘要最多两行。状态提示覆盖加载、空列表和读取失败。天气使用设计稿的静态示例数据，社媒六个位置保留占位。健身卡优先展示最近一个同时收到圆环进度和每日步数的日期。记录日期使用系统字体 12px / 18px。圆环按 Apple 当日目标绘制，缺少数据时显示中性轨道和步数短横线。状态由站主手动切换，灯箱每次打开时读取。离线显示灰色圆点，在线显示青绿色圆点，并在两种状态下显示对应文字。视口宽度达到 720px 时，顶部显示「按 ESC 退出」，颜色使用深色表面的 `--color-muted`。关闭按钮在底部居中。单列布局默认显示双层描边，其余布局在悬停或键盘聚焦时以 150ms 渐显外层描边。关闭按钮使用默认灰色文字，悬停或键盘聚焦时以 150ms 变亮。低于 720px 的单列布局隐藏顶部提示，关闭按钮固定在视口底部，保留 32px 间距及安全区，并复用导航的渐进模糊，内容末尾留出相应滚动空间。双列布局的关闭按钮放在内容下方，随灯箱一起滚动，按钮下方留白 40px。双列打开时遮罩在 600ms 内淡入。左栏从拍立得开始分组入场，每组间隔 120ms。右栏的动态面板和标题在 210ms 内淡入并从下方 8px 减速归位。每条动态将日期、正文和预览卡作为一组，从 220ms 起以 35ms 间隔依次入场。左栏模块和右栏条目均从下方 8px 处向上移动，淡入用时 300ms，位移用时 600ms。最后一条与左栏最后一组同在 360ms 开始，660ms 完成淡入，960ms 减速归位。单列打开时遮罩在 500ms 内淡入，各模块从拍立得开始每隔 100ms 分组入场，淡入用时 250ms，从下方 8px 处上移并在 500ms 内减速归位，动态面板作为最后一组整体出现。收起时各模块同步淡出并下移 8px，过渡最多 250ms。双列的动态面板原地淡出，位移由条目承担。响应式布局换栏和卡片换行时，发生位移的模块在 250ms 内平滑移动到新位置。关闭过渡完成后焦点回到头像，减少动态效果时直接切换。

### Particle Portrait

关于页头像固定为 248×280px，是该页唯一的焦点动效。静态像素肖像始终作为无 JavaScript、加载失败和减少动态偏好下的基础内容；增强路径用约 4px 间距的圆点采样图像，在进入视口时于 780ms 内从局部散开状态聚合为完整头像。精细指针只在头像范围内产生最大约 14px 的低幅弹性推挤，离开后带阻尼回位；触控设备不提供持续跟手替代。Canvas 离开视口或页面进入后台后停止绘制，不循环播放，也不延迟关于页正文出现。

## Do's and Don'ts

### Do:

- **Do** 让真实文章、项目图像和摄影承担视觉内容，不用占位装饰填满页面；照片完整比例在灯箱中呈现。
- **Do** 保持 592px 中央内容栏、16px 移动端 gutter 和正文自然文档流。
- **Do** 只保留固定在屏幕底部的 280×56px 图标 dock，并同步维护 safe area、内容净空和滚动留白；五个真实链接均满足 44×44px 最小目标。
- **Do** 使用低声量 14px 中文排版，通过留白、色阶与中等字重建立层级。
- **Do** 用 #9e9792 承载关键次级文字，只把 #8c8c8c 留给可舍弃元数据。
- **Do** 保留手写 Leo 标记和五枚 Figma 原作导航 SVG 的作者性。
- **Do** 以 44×44px 为默认交互目标；紧凑分类标签、分段控件与正文内链接可按视觉密度和操作场景适当缩小，保持清晰的点击边界与 `:focus-visible`，并尊重 `prefers-reduced-motion`。项目分类筛选明确保留 32px 按钮与 40px 轨道，不因低于 44px 单独判为缺陷；完整例外规则见 `PERSONAL_SITES_DESIGN_SYSTEM.md` 的实施原则。
- **Do** 让移动端项目与履历回到单列、内容自然堆叠，确保页脚和滚动目标不被 dock 遮挡，并让 top-layer `dialog` 覆盖 dock；终检同时覆盖桌面与 390px 手机。

### Don't:

- **Don't** 使用纯白页面、厚重纸张卡片或大面积高对比色块破坏暖纸的安静层级。
- **Don't** 增加顶部文字导航、吸顶栏或第二套导航；固定底部 dock 是唯一站点导航。
- **Don't** 把 dock 放回页面末尾，或省略底部安全区、内容净空与滚动留白。
- **Don't** 用高于模态层的 `z-index` 强行显示 dock；原生 top-layer `dialog` 必须完整覆盖它。
- **Don't** 用巨型英雄字、全屏口号、过度装饰或客户端动效延迟真实内容出现。
- **Don't** 用通用图标库、emoji 或临摹近似图替换 Figma 导航资产和 Leo 标记。
- **Don't** 把每一组内容包成圆角卡片，或用阴影代替留白和结构。
- **Don't** 在灯箱中按网格卡片比例裁切照片，或在移动端整体缩小正文来换取空间。
- **Don't** 把照片详情实现为脱离摄影页语境的独立详情版式。


### 2026-11-05：首页与简介编排

首页按 Figma `21078:2308` 依次展示签名、四段个人介绍、联系入口、近期文章、精选项目、常用工具和屏幕之外。常用工具及联系方式复用现有实现和真实数据；照片继续沿用亮暗主题的既有组件与 CMS 选图。`/resume` 按 `21165:3473` 以「关于我」作为一级标题，之后为介绍、网站 / GitHub / 邮箱、工作经历、项目经验、技能与工具、教育经历。职业事实继续由 resume 内容维护。底部 dock 仅保留首页、作品、写作、摄影与偏好，不显示“简介”；`/resume` 通过首页“了解更多”和页脚履历入口访问；独立关于页撤除，`/about` 与 `/en/about` 分别跳转到对应语言首页。保留既有变量、组件样式及响应式行为。

首页入场沿用 `--duration-route-enter`、位移和模糊 token 与 `power3.out` 缓动。标题、段落、文章、项目、联系方式和工具图标按文档顺序逐项进入；照片标题与当前主题显示的照片组件分别进入，组件内部交互保持独立。首页下方区块用 `data-route-enter-viewport` 标记，首屏外元素进入视口后只播放一次，重复滚动不重播；首屏内内容直接加入载入序列。键盘聚焦立即结束对应元素的入场，减少动态效果时直接显示全部内容；路由切换清理观察器和动画，历史返回时已滚过的内容保持清晰。

文章与项目详情复用同一套视口入场：正文全部直接子块（标题、段落、列表、引用、图片等）进入视口时播放一次，容器与内部元素不重复动画。直接访问与站内打开均生效；站内打开时封面、标题和元信息继续由共享过渡负责，正文不再使用前三块的独立 View Transition，避免双重位移。键盘聚焦、减少动态效果和历史返回清理沿用公共入场逻辑。
