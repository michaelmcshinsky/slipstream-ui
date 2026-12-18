import type { MarketingCopy } from './types';

export const zh: MarketingCopy = {
  home: {
    whatsNew: '最新动态 →',
    aiFirstBadge: 'AI 优先 · MIT',
    reactBadge: 'React 18–19',
    heroTitleLead: '你的 AI 已经了解',
    heroTitleHighlight: '你的设计系统',
    heroDescription:
      'Slipstream UI 是为 AI 辅助开发打造的组件系统。每个组件都附带机器可读的规范、提供该规范的 MCP 服务器，以及让智能体保持准确的校验器。',
    getStarted: '开始使用',
    starOnGithub: '在 GitHub 上加星',
    copy: '复制',
    copied: '已复制',
    liveDemoNote: '交互式演示 · 完全由 Slipstream UI 组件驱动',
    welcomeTitle: '询问关于 Slipstream',
    welcomeSuggestions: ['它有什么不同？', '清单是如何工作的？'],
    promptPlaceholder: '试一试…',
    send: '发送',
    agentStripLabel: '兼容客户端',
    aiAssistantsNote: '面向 AI 助手',
    stats: ['个组件', 'UI + AI 组件', '个面向智能体的 MCP 工具', '有效用法误报（100 个已审核用例）'],
    featuresHeading: '为当下编写软件的方式而构建',
    featuresIntro:
      '越来越多的界面由模型编写。Slipstream 给它们比从训练数据中抓取的文档更好的东西：可查询的规范，以及可自我检查的护栏。',
    features: [
      {
        title: '机器可读清单',
        body: '每个组件都附带 COMPONENT_MANIFEST：精确的 prop 模式、默认值、反模式、无障碍要求和组合规则。',
      },
      {
        title: 'validate_usage MCP 工具',
        body: '智能体在输出前依据清单校验生成的 JSX —— 臆造的 prop 和缺失的必填项可以在发布前被发现。',
      },
      {
        title: '兼容 shadcn 的注册表',
        body: '通过任何兼容 shadcn 的 CLI 安装真实源文件，或使用软件包。你的代码库，你的规则。',
      },
      {
        title: '完全无状态',
        body: '没有运行时锁定。可接入任何后端 —— Vercel AI SDK、LangGraph 或原始流。组件负责渲染；状态由你掌控。',
      },
      {
        title: '无障碍：自动化检查',
        body: '每个组件都会运行 jest-axe，并包含 aria-busy 流式状态和减少动效变体。自动化检查只覆盖部分问题；validate_usage 校验的是结构而非 WCAG 合规，因此还需使用辅助技术进行测试。',
      },
      {
        title: '可细化到令牌的主题',
        body: '一次 createTheme() 调用即可输出所有 CSS 变量。圆角、深色模式、即时切换 —— 无需重建。',
      },
    ],
    howHeading: 'AI 如何使用它',
    howIntro: '可选：连接 MCP 客户端时的三个步骤。无需微调，无需提示词咒语。',
    steps: [
      {
        title: '连接',
        body: '将 Claude Code 或 Cursor 指向 Slipstream MCP 服务器，或提供 llms.txt 与 /llm markdown 路由。',
      },
      {
        title: '查询规范',
        body: '智能体调用 get_component_manifest 和 get_usage_examples —— 精确的 prop、默认值和反模式。',
      },
      {
        title: '自我校验',
        body: '输出前，validate_usage 会依据清单检查生成的 JSX 并纠正臆造的 prop。',
      },
    ],
    validatorHeading: '捕获失败模式',
    validatorIntroBefore: '智能体会猜测',
    validatorIntroAfter: '然后校验清单，在写入之前拒绝该片段。',
    validatorCards: [
      { title: '1. 臆造用法', note: '该 prop 不存在，且缺少必需的 onSubmit。' },
      { title: '2. validate_usage 响应', note: '为展示已截断；该工具还会返回清单中的反模式。' },
      { title: '3. 正确用法', note: '依据文档、MCP 服务器和注册表提供的同一契约完成校验。' },
    ],
    themesHeading: '库自带主题',
    themesIntro: '包含 Default、Dark、Violet、Zinc 和 Console 预设。在下方选择预设即可实时切换真实组件的主题（切换器需要 JavaScript）。',
    comparisonHeading: '对比',
    comparisonIntro: '其他库为人类编写文档。Slipstream 为双方编写文档。',
    comparisonCapability: '能力',
    comparisonCapabilities: [
      '分发模式',
      '提供的组件',
      '每个组件的机器可读规范',
      'MCP 服务器',
      '依据规范校验生成的 JSX',
      'llms.txt',
      '每个组件/页面的标准 markdown',
      'AI 聊天组件',
      '状态与传输',
      '样式',
      '主题预设',
      '对等依赖',
      '许可证',
    ],
    comparisonFootnote:
      '反映截至 2026 年 12 月各项目的公开文档和已发布包 · ✅ 提供 · 🟡 部分提供或采用不同模式 · ❌ 此用途未提供',
    comparisonCards: [
      {
        title: '选择 Slipstream',
        body: '当智能体必须生成符合设计系统的正确代码，并且你希望发布前有校验器把关。',
      },
      {
        title: '选择 shadcn/ui + AI Elements',
        body: '当生态系统规模和拥有超大基础组件代码库最重要时。',
      },
      {
        title: '选择 assistant-ui',
        body: '当你需要经过实战检验的聊天运行时：流式传输、工具和生成式 UI 作为核心产品。',
      },
      {
        title: '选择 MUI',
        body: '当你需要带 Emotion 主题和成熟 UI 组件的广泛 Material Design 组件库，但不需要 AI 聊天组件时。',
      },
    ],
    comparisonRows: [
      {
        slipstream: 'npm 包（ESM + CJS）',
        shadcn: '通过 CLI 复制源码',
        assistantUi: 'npm 包',
        mui: 'npm 包',
      },
      {
        slipstream: '{componentCount} 个（{coreComponentCount} 个 UI + {aiComponentCount} 个 AI）',
        shadcn: 'UI 原语 + AI Elements',
        assistantUi: '聊天界面 + 原语',
        mui: '广泛的 UI 集合，无聊天',
      },
      {
        slipstream: '是: props、a11y、反模式',
        shadcn: '部分: registry.json（文件、依赖）',
        assistantUi: '否',
        mui: '否',
      },
      {
        slipstream: '是: 9 个工具，含 validate_usage',
<<<<<<< HEAD
        shadcn: '无原生 MCP 服务器；注册表 CLI',
=======
        shadcn: '部分: 浏览、搜索、安装',
>>>>>>> fix/mcp-tool-surface
        assistantUi: '否',
        mui: '部分: 代理技能',
      },
      { slipstream: '是: validate_usage', shadcn: '否', assistantUi: '否', mui: '否' },
      { slipstream: '是', shadcn: '是', assistantUi: '是', mui: '否' },
      {
        slipstream: '是: /llm/*.md',
        shadcn: '部分: 仓库中的 MDX',
        assistantUi: '是: .md 页面',
        mui: '否',
      },
      {
        slipstream: '是: 内置 {aiComponentCount} 个',
        shadcn: '是: AI Elements（独立）',
        assistantUi: '是: 核心方向',
        mui: '否',
      },
      {
        slipstream: '无状态: 自带后端',
        shadcn: '仅组件',
        assistantUi: '运行时适配器（AI SDK、LangGraph、自定义）',
        mui: '不适用: 无聊天组件',
      },
      {
        slipstream: 'Tailwind + CSS 变量',
        shadcn: 'Tailwind + CSS 变量',
        assistantUi: 'Tailwind',
        mui: 'Emotion + 主题对象',
      },
      {
        slipstream: '4 种（Default、Dark、Violet、Zinc）',
        shadcn: 'CSS 变量主题',
        assistantUi: 'CSS 变量',
        mui: '主题对象',
      },
      {
        slipstream: 'react、react-dom',
        shadcn: 'react',
        assistantUi: 'react',
        mui: 'react、@emotion/react、@emotion/styled',
      },
      { slipstream: 'MIT', shadcn: 'MIT', assistantUi: 'MIT', mui: 'MIT' },
    ],
    templatesHeading: '从模板开始',
    templatesIntro: '完全由 Slipstream 组件构建、可直接复制粘贴的完整模式。',
    browseTemplates: '浏览所有模板 →',
    templates: [
      { name: '流式聊天', body: 'Markdown 回复、停止生成、滚动固定、反馈操作。' },
      { name: '智能体仪表板', body: '带人工审批的工具调用、推理步骤和任务进度。' },
      { name: 'RAG 引用', body: '带内联引用标签和来源页脚的有依据答案。' },
    ],
    agentPathTitle: '面向智能体开发者 →',
    agentPathBody:
      '将 MCP 服务器接入 Claude Code 或 Cursor，在输出前运行 validate_usage，或提供 llms.txt 和 markdown 路由 —— 六个工具，三种使用方式。',
    productPathTitle: '面向产品团队 →',
    productPathBody:
      '用无状态组件、jest-axe 覆盖和你自己的后端，发布生产级聊天界面 —— 流式 markdown、停止生成、引用和审批。',
    ctaHeading: '更快发布 AI 界面',
    ctaBody: '{componentCount} 个组件（{coreComponentCount} UI + {aiComponentCount} AI），每个都有清单和面向智能体生成 JSX 的 MCP 校验器。',
    startBuilding: '开始构建',
    demo: {
      you: '你',
      assistant: '助手',
      initialMessage: 'Slipstream UI 有什么不同？',
      reply: `Slipstream UI 提供 **{componentCount} 个可用于生产的组件**（{coreComponentCount} 个核心组件 + {aiComponentCount} 个 AI 组件），每个都附带机器可读的 \`COMPONENT_MANIFEST\`。

本页的实时实验室运行的是真实组件库：DataTable 的选择与分页、MetricCard、SelectMenu、InputGroup、ButtonGroup、ConfirmDialog、Drawer、命令式 toast 以及 Stepper。

你的智能体通过 MCP 查询相同的 manifest，读取 prop 模式与反模式，并在输出代码前校验自身结果。第一次就得到正确的界面。`,
      anyMcpClient: '任何 MCP 客户端',
      transcriptLabel: '对话记录',
      responseComplete: '回复已完成。',
    },
    lab: {
      eyebrow: '实时演示',
      title: '在本页面运行的框架',
      description: '没有截图。下面的每个控件都是 Slipstream 组件：选择、分页、菜单、浮层、toast 和向导。',
      footer:
        '每个组件都附带 COMPONENT_MANIFEST、测试和实时文档页面。这个实验室就是你的智能体通过 MCP 查询的同一个库。',
      tabs: { data: '数据', forms: '表单', overlays: '浮层', flow: '流程' },
      data: {
        caption: '自动化运行',
        activeRuns: '活跃运行',
        thisWeek: '本周',
        selected: '已选择',
        selectedOne: '已选择 {count} 项',
        selectedOther: '已选择 {count} 项',
        useTheCheckboxes: '使用复选框',
        successRate: '成功率',
        vsLastWeek: '对比上周',
        columns: { workflow: '工作流', status: '状态', owner: '负责人', seats: '席位' },
        runs: {
          onboardingEmails: '入职邮件',
          invoiceSync: '发票同步',
          churnScoring: '流失评分',
          weeklyDigest: '每周摘要',
          leadEnrichment: '线索补充',
          accessReview: '访问权限审查',
        },
        statuses: { success: '成功', warning: '警告', info: '信息' },
        archive: '归档',
        clear: '清除',
        archivedOne: '已归档 {count} 个运行',
        archivedOther: '已归档 {count} 个运行',
      },
      forms: {
        selectMenuCaption: 'SelectMenu: 富选项与分组',
        inputGroupCaption: 'InputGroup: 无缝附加项',
        buttonGroupCaption: 'ButtonGroup: 相连分段',
        planLabel: '计划',
        domainLabel: '站点域名',
        viewModeLabel: '视图模式',
        views: { list: '列表', board: '看板', calendar: '日历' },
        plans: {
          free: { label: '免费', description: '1 个项目，社区支持' },
          pro: { label: '专业版', description: '无限项目，优先支持' },
          team: { label: '团队版', description: 'SSO、审计日志、共享计费' },
        },
        planGroups: { individual: '个人', business: '企业' },
        summary: '计划：{plan} · 视图：{view} · 域名：{domain}',
      },
      overlays: {
        deleteProject: '删除项目…',
        openDrawer: '打开抽屉',
        description:
          'ConfirmDialog 处理焦点捕获、Escape 与异步待处理状态；toast 是命令式的（toast.success()），并显示在所有浮层之上。',
        confirmTitle: '删除项目？',
        confirmDescription: '这会永久删除该项目及其运行记录，且无法撤销。',
        confirm: '删除',
        deleted: '项目已删除',
        savedTitle: '已保存',
        savedBody: '你的更改已生效',
        rateLimitedTitle: '已达到速率限制',
        rateLimitedBody: '3 秒后重试',
        headsUpTitle: '请注意',
        headsUpBody: '有新版本可用',
        drawerTitle: '筛选运行',
        drawerDescription: '带表单的抽屉，支持 Escape 与点击背景关闭。',
        noteLabel: '备注',
        notePlaceholder: '仅显示失败的运行，最近 24 小时…',
        apply: '应用',
        applied: '已应用筛选',
        noNote: '未添加备注',
      },
      flow: {
        steps: {
          basics: { label: '基础', description: '名称与负责人' },
          access: { label: '访问', description: '角色与 SSO' },
          billing: { label: '计费', description: '计划与席位' },
          review: { label: '审核' },
        },
        summary: '第 {current} 步，共 {total} 步: {label}',
        descriptionSuffix: '（{description}）',
        back: '返回',
        next: '下一步',
        states: { completed: ' （已完成）', current: ' （当前步骤）', upcoming: ' （即将到来）' },
      },
    },
  },
  about: {
    title: '关于 Slipstream UI',
    description:
      '一个小型开源项目，只有一个论点：编码智能体也是用户，它们理应获得机器可读的契约。',
    updated: '2026 年 11 月',
    sections: [
      {
        heading: '为什么存在',
        blocks: [
          {
            type: 'p',
            text: 'AI 编码助手擅长编写 React，却不擅长记住从未见过的设计系统的精确 prop 名称、必填字段和无障碍规则。常见的解决办法是增加提示上下文或写更长的 README —— 但组件一改，两者都会失效。',
          },
          {
            type: 'p',
            text: 'Slipstream UI 反转方向：事实来源随代码一起发布。{componentCount} 个组件中的每一个都携带 `COMPONENT_MANIFEST`；MCP 服务器提供这些清单，`validate_usage` 在代码进入编辑器之前依据清单校验生成的 JSX。',
          },
        ],
      },
      {
        heading: '原则',
        blocks: [
          {
            type: 'ul',
            items: [
              '**智能体是一等用户。** 智能体可查询的契约，与人类可读的 prop 表同样重要。',
              '**设计上无状态。** 组件负责渲染；状态、传输和数据由你掌控。没有运行时锁定，也没有隐藏的提供者。',
              '**无障碍不是变体。** 键盘行为、ARIA 连接和减少动效路径都是组件契约的一部分，并由 jest-axe 套件覆盖。',
              '**代码属于你。** 通过 npm 包或兼容 shadcn 的注册表安装，并将源码保留在你的仓库中。',
            ],
          },
        ],
      },
      {
        heading: '谁在维护',
        blocks: [
          {
            type: 'p',
            text: 'Slipstream UI 由 [Michael McShinsky]({githubProfile}) 公开构建和维护。欢迎在 [GitHub 仓库]({repo}) 提交 issue、参与讨论和发起 pull request。',
          },
          {
            type: 'p',
            text: '当前版本：`v{version}`。项目遵循语义化版本，并从 CI 发布并附带 npm 来源证明。',
          },
        ],
      },
      {
        heading: '如何验证这些说法',
        blocks: [
          {
            type: 'ul',
            items: [
              '[阅读清单](/docs/ai-manifests)并与组件源码对比。',
              '[运行 MCP 服务器](/docs/mcp)并对故意写坏的片段调用 `validate_usage`。',
              '[查看无障碍声明](/accessibility)与自动审计范围。',
              '[安全政策]({repo}/blob/main/SECURITY.md)和 [security.txt](/.well-known/security.txt)。',
            ],
          },
        ],
      },
    ],
  },
  contact: {
    title: '联系我们',
    description: '通过 GitHub 联系维护者——错误报告、问题和安全报告各有专门渠道。',
    channels: [
      {
        heading: '错误报告',
        body: '遇到故障或异常行为？请[提交 issue]({repo}/issues/new)，并附上页面、所用的辅助技术或代理以及预期行为。',
        ctaLabel: '提交 issue',
        ctaHref: '{repo}/issues/new',
      },
      {
        heading: '问题与想法',
        body: '使用问题、功能建议和「是否有这个功能？」请到 [GitHub Discussions]({repo}/discussions)。',
        ctaLabel: '发起讨论',
        ctaHref: '{repo}/discussions',
      },
      {
        heading: '安全',
        body: '请勿公开提交安全漏洞。请遵循[安全政策]({repo}/blob/main/SECURITY.md)进行私密报告。',
        ctaLabel: '阅读 SECURITY.md',
        ctaHref: '{repo}/blob/main/SECURITY.md',
      },
    ],
  },
  accessibility: {
    title: '无障碍声明',
    description: 'Slipstream UI 的组件库和本文档站点均以 WCAG 2.2 AA 级为目标。',
    updated: '2026 年 12 月',
    sections: [
      {
        heading: '合规目标',
        blocks: [
          {
            type: 'p',
            text: '组件库和本网站均依据 [WCAG 2.2 AA 级](https://www.w3.org/TR/WCAG22/)开发。无障碍回归被视为缺陷，而非增强。',
          },
          {
            type: 'p',
            text: '本声明涵盖自动合规证据和已知差距。它并非声称已完全通过人工合规：与真实用户进行的辅助技术测试仍在继续。',
          },
        ],
      },
      {
        heading: '组件库如何测试',
        blocks: [
          {
            type: 'ul',
            items: [
              '**jest-axe 套件**覆盖每个组件，并在每次 pull request 的 CI 中运行。',
              '**键盘行为**作为组件契约的一部分实现（复合控件中的漫游 tabindex、Escape/方向键处理、可见焦点环）。',
              '**减少动效**在流式指示器、抽屉、对话框和滚动行为中得到遵循。',
              '**ARIA 契约**记录在每个 COMPONENT_MANIFEST 中，并由智能体通过 MCP 看到的同一规则强制执行。',
            ],
          },
          {
            type: 'p',
            text: '每个组件的细节请参阅[面向 AI 生成界面的无障碍指南](/docs/guides/accessibility-ai)。',
          },
        ],
      },
      {
        heading: '本网站如何测试',
        blocks: [
          {
            type: 'p',
            text: '文档站点在发布检查清单中会对主要路由运行自动 axe-core 审计。审计覆盖 WCAG 2.0/2.1/2.2 的 A 和 AA 规则，并可从仓库复现：',
          },
          {
            type: 'code',
            text: 'pnpm --filter slipstream-ui-docs build\npnpm --filter slipstream-ui-docs start -- -p 3111\npnpm --filter slipstream-ui-docs audit:a11y -- http://localhost:3111',
          },
          {
            type: 'p',
            text: '覆盖路由：首页、文档索引、安装、代表性组件页、MCP、模板、更新日志、关于、本页、联系、合规报告、浏览器支持矩阵、版本管理和法务页面。每条路由均在**浅色和深色模式**下审计，并包含一份法语样本以覆盖翻译后的界面。包括最新运行结果和违规情况在内的证据发布在[无障碍合规报告](/accessibility/conformance)中。Lighthouse 在 2026 年 11 月的抽样路由上报告无障碍 100 分。',
          },
          {
            type: 'p',
            text: '自动化工具只能检测部分问题；它无法验证阅读顺序、任务完成或替代文本的质量。',
          },
        ],
      },
      {
        heading: '已知限制',
        blocks: [
          {
            type: 'ul',
            items: [
              '完整的屏幕阅读器人工审计（Windows 上的 NVDA、macOS/iOS 上的 VoiceOver）尚未完成。自动覆盖不能替代它。',
              '文档中链接的第三方内容（GitHub、外部标准页面）不在我们的控制范围内。',
              '部分交互式演示使用计时器模拟流式传输和智能体行为；它们仅用于说明且可键盘操作，但不是生产级传输。',
            ],
          },
        ],
      },
      {
        heading: '报告障碍',
        blocks: [
          {
            type: 'p',
            text: '如果有什么阻碍了你，请[提交 issue]({repo}/issues/new)，说明页面、使用的辅助技术以及你的预期。安全相关的报告应遵循[安全政策]({repo}/blob/main/SECURITY.md)。也可以发送邮件至 [{email}](mailto:{email})。',
          },
          { type: 'p', text: '我们力求在五个工作日内确认收到无障碍报告。' },
        ],
      },
    ],
  },
  privacy: {
    title: '隐私政策',
    description: '简要说明：我们保存你的主题偏好，仅在你接受 cookie 时统计流量，绝不投放广告或进行跨站跟踪。',
    updated: '2026 年 11 月',
    sections: [
      {
        heading: '我们在你的设备上保存什么',
        blocks: [
          {
            type: 'ul',
            items: [
              '`slipstream-theme` —— 你的浅色/深色偏好，避免站点闪出错误主题。',
              '`slipstream-consent` —— 你的 cookie 选择，避免重复询问。',
            ],
          },
          { type: 'p', text: '这两个值都不会发送到服务器。清除站点数据即可重置它们。' },
        ],
      },
      {
        heading: '分析',
        blocks: [
          {
            type: 'p',
            text: '分析**默认关闭**。如果你选择“全部接受”，我们会加载 Google Analytics 4（衡量 ID `G-QDQXNJV9MD`）以及不使用 Cookie 的 Cloudflare Web Analytics 信标（汇总的 Core Web Vitals 和性能数据）。GA4 会设置第一方 `_ga` cookie，并记录页面浏览、来源页面以及粗略的设备/浏览器信息。GA4 不会记录或存储 IP 地址，我们也关闭了 Google 信号和广告个性化信号，因此该媒体资源只生成汇总报告。Google 和 Cloudflare 作为处理者代表我们处理这些数据，并可能将其存储在你所在国家/地区之外。',
          },
          {
            type: 'p',
            text: '我们绝不加载广告、再营销或会话回放脚本。你可以随时在浏览器中清除本站数据以撤回同意，这也会删除 `_ga` cookie；下次访问时横幅会再次出现。',
          },
        ],
      },
      {
        heading: '联系消息',
        blocks: [
          {
            type: 'p',
            text: '本站没有联系表单。请通过联系页面列出的 GitHub 渠道与我们联系：错误报告使用 Issues，问题使用 Discussions，安全漏洞请按 SECURITY.md 中的私密渠道报告。GitHub 依据其自身隐私政策处理你提交的个人资料和内容。我们仅将其用于回复，并最多保留 24 个月。',
          },
        ],
      },
      {
        heading: '第三方请求',
        blocks: [
          {
            type: 'p',
            text: '除了上文所述、仅在你接受分析后才会加载的 Google Analytics 标签和 Cloudflare Web Analytics 信标外，本网站不会代表你向第三方发起请求。指向 GitHub 和 npm 的链接（“在 GitHub 上加星”按钮、包名、仓库链接）是普通超链接：它们在新标签页中打开这些网站，你的 IP 地址和用户代理会依据这些网站自身的隐私政策被接收，与访问任何网站一样。处理者与用途：我们的托管服务商（请求日志）、Cloudflare（托管/CDN 及不使用 Cookie 的 Web Analytics，仅在同意后用于分析）和 Google（仅在同意后用于分析）。',
          },
        ],
      },
      {
        heading: '托管日志',
        blocks: [
          {
            type: 'p',
            text: '我们的托管服务商为安全和防滥用记录标准请求日志（IP 地址、用户代理、请求的 URL），并按他们的政策保留。',
          },
        ],
      },
      {
        heading: '我们不做的事',
        blocks: [
          {
            type: 'ul',
            items: ['没有广告或再营销像素。', '不出售或出租个人数据。', '没有广告画像或跨站跟踪。'],
          },
        ],
      },
      {
        heading: '你的权利',
        blocks: [
          {
            type: 'p',
            text: '视你所在地区，你可能有权访问、更正、导出或删除我们持有的你的个人数据，并反对处理。发送邮件至 [{email}](mailto:{email})，我们将在 30 天内回复。你也可以向当地监管机构投诉。',
          },
        ],
      },
      {
        heading: '儿童',
        blocks: [{ type: 'p', text: '本站是开发者资源，不面向 16 岁以下儿童。' }],
      },
      {
        heading: '变更',
        blocks: [
          {
            type: 'p',
            text: '当做法发生变化时，我们会更新本页及其“最后更新”日期。另请参阅我们的[使用条款](/terms)。',
          },
        ],
      },
      {
        heading: '联系',
        blocks: [{ type: 'p', text: '关于本政策的问题：[{email}](mailto:{email})。' }],
      },
    ],
  },
  terms: {
    title: '使用条款',
    description: '适用于本网站和 Slipstream UI 软件包的通俗条款。',
    updated: '2026 年 11 月',
    sections: [
      {
        heading: '软件',
        blocks: [
          {
            type: 'p',
            text: 'Slipstream UI 软件包依据 [MIT 许可证]({repo}/blob/main/LICENSE)发布。你可以商业使用、修改和再分发，前提是包含版权声明和许可声明。若与本文冲突，以许可证文本为准。',
          },
        ],
      },
      {
        heading: '无担保',
        blocks: [
          {
            type: 'p',
            text: '本网站、文档、清单、MCP 工具和软件包均**按原样**提供，不作任何明示或暗示的担保，包括特定用途适用性。你有责任审查生成的代码并做出自己的产品决策。',
          },
        ],
      },
      {
        heading: '可接受的使用',
        blocks: [
          {
            type: 'ul',
            items: [
              '不得利用本站违法、侵权或传播恶意软件。',
              '不得试图干扰或使托管基础设施过载。',
              '不得将修改过的软件包版本冒充为官方发布。',
              '速率限制和合理使用期望适用于任何托管端点。',
            ],
          },
        ],
      },
      {
        heading: '责任限制',
        blocks: [
          {
            type: 'p',
            text: '在法律允许的最大范围内，维护者不对因使用本站或软件包而产生的间接、附带或后果性损害，或利润、数据损失承担责任。',
          },
        ],
      },
      {
        heading: '第三方链接和服务',
        blocks: [
          {
            type: 'p',
            text: '本站链接到 GitHub、npm 及其他第三方服务。你使用这些服务时适用其条款和隐私政策。',
          },
        ],
      },
      {
        heading: '变更',
        blocks: [
          {
            type: 'p',
            text: '我们可能会更新这些条款；“最后更新”日期也会随之变化。更新后继续使用即表示你接受修订后的条款。',
          },
        ],
      },
      {
        heading: '联系',
        blocks: [
          {
            type: 'p',
            text: '关于这些条款的问题：[{email}](mailto:{email})。另请参阅[隐私政策](/privacy)。',
          },
        ],
      },
    ],
  },
};
