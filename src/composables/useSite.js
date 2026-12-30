import { ref, computed, watchEffect } from 'vue'

export const I18N = {
  zh: {
    title: 'liujit · 开源作品集',
    desc: 'liujit 的 Go 与 Kratos 开源作品集，收录 Kratos Admin、Kratos Kube、Kratos Shop、米罐记账（Kratos Nest Ledger）、Kratos Edu 及基础库，提供源码和在线演示。',
    'nav.projects': '精选项目', 'nav.libs': '基础库', 'nav.demos': '在线演示',
    'hero.h1a': '把工程实践，', 'hero.h1b': '写成开源项目', 'hero.h1c': '。',
    'hero.lead': '我是 liujit，专注 Go 微服务与云原生全栈开发。这里收录了我用 Kratos 开发的管理后台、应用发布平台、商城、家庭记账和家校协作项目。',
    'hero.ledger': '新项目 · 米罐记账',
    'hero.cta1': '浏览项目', 'hero.cta2': 'GitHub 主页',
    'gh.tag': 'GitHub 简介', 'gh.meta': '开源作者',
    'gh.bio': '专注 Go 微服务与云原生全栈，持续把工程实践写成开源项目。',
    'gh.cta': '访问 GitHub 主页',
    'stat.repos': '开源仓库', 'stat.demos': '在线演示服务', 'stat.stack': '全栈技术栈', 'stat.mit': '开放协议',
    'sec1.title': '精选项目', 'sec1.desc': '五个全栈项目，涵盖企业管理、应用发布、多门店商城、家庭记账和家校协作。',
    'p.admin': '前后端分离的企业级管理系统。Go + Kratos 后端，Vue 管理后台，uni-app 与 React/Taro 多端底座；内置多租户 RBAC、版本化迁移、SSE，以及基于 MCP 工具的 AI 助手与人工确认机制。',
    'p.kube': '基于 Kratos Admin 的云原生应用发布平台：YAML 导入应用、版本发布与冻结、部署实例编排、多集群升级与回滚，把「发布一个服务」变成可追溯、可回放的流程。',
    'p.shop': '多门店商城与商品中心：商品、订单、支付、评论、收藏、营销与服务，配套管理后台、uni-app 与 React/Taro 商城端，并可选接入 Gorse 推荐服务。',
    'p.ledger': '米罐记账支持个人记账和家庭共享。你可以记录日常收支、设置月度预算，按月或按年查看分类统计。邀请家人加入账本后，就能一起查看家庭收支。房租等固定支出可自动入账，也可到期提醒确认。',
    'p.edu': 'AI 学堂面向老师、家长和学生，围绕智能出题、作业批改、考试测评、错题复习和学情分析设计家校协作流程。项目已搭建管理端和移动端骨架，教育业务仍在设计中。',
    'link.demo': '在线演示', 'link.source': '查看源码',
    'sec2.title': '基础库与工具', 'sec2.desc': '支撑上层业务的可复用模块，按需独立引入。',
    'lib.core': 'Kratos 服务通用运行时：基础设施装配、协议服务、公共资源同步与应用生命周期管理。',
    'lib.kit': '面向 Kratos v3 的多模块工具库：启动、配置、传输、数据访问、安全、消息、观测、AI 与工作流。',
    'lib.gorm': '基于 GORM 与 gorm/gen 的通用仓储实现、分页与强类型查询选项，以及数据库代码生成器。',
    'lib.scripts': '面向 Go 应用的嵌入式脚本框架：统一引擎接口、生命周期、引擎池与脚本源，内置 9 个语言引擎。',
    'lib.utils': '面向 Go 业务服务的通用工具库，按功能拆分为可独立引入的包与子模块。',
    'lib.mp.lang': 'Go / 写作',
    'lib.mp': '公众号专栏《用 Go 把 AI 应用接进业务系统》，记录权限、日志、成本、知识库与效果评估的实战路径。',
    'sec3.title': '在线演示', 'sec3.desc': '米罐记账可在手机浏览器中体验，其他项目从管理后台进入。',
    'demo.admin': 'Kratos Admin 管理后台', 'demo.kube': 'Kratos Kube 应用发布平台', 'demo.shop': 'Kratos Shop 商城系统',
    'demo.ledger': '米罐记账 · 个人与家庭账本',
    langBtn: 'EN', themeTitle: '切换主题'
  },
  en: {
    title: 'liujit · Open Source',
    desc: "Explore liujit's Go and Kratos projects, including Kratos Admin, Kratos Kube, Kratos Shop, MiGuan Ledger (Kratos Nest Ledger), Kratos Edu, libraries and live demos.",
    'nav.projects': 'Projects', 'nav.libs': 'Libraries', 'nav.demos': 'Live Demo',
    'hero.h1a': 'Turning engineering practice', 'hero.h1b': 'into open source', 'hero.h1c': '.',
    'hero.lead': "Hi, I'm liujit. I build cloud-native applications with Go and Kratos, including an admin console, a deployment platform, a commerce suite, a family budgeting app and a school–family collaboration project.",
    'hero.ledger': 'New project · MiGuan Ledger',
    'hero.cta1': 'Explore Projects', 'hero.cta2': 'GitHub Profile',
    'gh.tag': 'GitHub Profile', 'gh.meta': 'Open-source author',
    'gh.bio': 'Focused on Go microservices and cloud-native full-stack — turning engineering practice into open source.',
    'gh.cta': 'Visit GitHub profile',
    'stat.repos': 'Open-source repos', 'stat.demos': 'Live demo services', 'stat.stack': 'Full-stack toolchain', 'stat.mit': 'MIT licensed',
    'sec1.title': 'Featured Projects', 'sec1.desc': 'Five full-stack projects for administration, deployment, commerce, family finances and education.',
    'p.admin': 'A decoupled enterprise admin system. Go + Kratos backend, Vue admin console, uni-app and React/Taro multi-platform foundation; built-in multi-tenant RBAC, versioned migrations, SSE, and an AI assistant with MCP tools and human-in-the-loop approval.',
    'p.kube': 'A cloud-native application delivery platform built on Kratos Admin: import apps from YAML, publish and freeze versions, orchestrate deployment instances, and upgrade or roll back across clusters — making every release traceable and replayable.',
    'p.shop': 'Multi-store commerce and product center: catalog, orders, payments, reviews, favorites, marketing and services, with an admin console plus uni-app and React/Taro storefronts and optional Gorse recommendations.',
    'p.ledger': 'MiGuan Ledger helps individuals and families track income and expenses, set personal monthly budgets and compare spending by category. Invite family members by QR code to see household totals. Recurring expenses like rent can be logged automatically or after confirmation.',
    'p.edu': 'AI Learning Hub brings teachers, parents and students together. Its design covers AI-assisted question creation, grading, assessments, review of incorrect answers and learning analytics. The admin and mobile foundations are in place, and education features are still in design.',
    'link.demo': 'Live Demo', 'link.source': 'View Source',
    'sec2.title': 'Foundation Libraries & Tools', 'sec2.desc': 'Reusable modules that power the projects above — import only what you need.',
    'lib.core': 'General-purpose runtime for Kratos services: infrastructure wiring, protocol servers, shared resource sync and application lifecycle.',
    'lib.kit': 'Multi-module toolkit for Kratos v3: bootstrap, config, transport, data access, security, messaging, observability, AI and workflows.',
    'lib.gorm': 'GORM and gorm/gen based toolkit: generic repositories, pagination, strongly typed query options and database code generation.',
    'lib.scripts': 'Embedded scripting framework for Go apps: unified engine interface, lifecycle, engine pool and script sources, with 9 language engines built in.',
    'lib.utils': 'General-purpose utilities for Go services, split into independently importable packages and sub-modules.',
    'lib.mp.lang': 'Go / Writing',
    'lib.mp': 'A WeChat official account column on bringing AI applications into production systems with Go — permissions, logging, cost, knowledge bases and evaluation.',
    'sec3.title': 'Live Demos', 'sec3.desc': 'MiGuan Ledger opens in a mobile web app. Other demos open in admin consoles.',
    'demo.admin': 'Kratos Admin dashboard', 'demo.kube': 'Kratos Kube delivery platform', 'demo.shop': 'Kratos Shop commerce suite',
    'demo.ledger': 'MiGuan Ledger · Family finances',
    langBtn: '中文', themeTitle: 'Toggle theme'
  }
}

const LANG_KEY = 'liujit.lang'
const THEME_KEY = 'liujit.theme'

function read(key) {
  try { return localStorage.getItem(key) } catch (e) { return null }
}
function store(key, val) {
  try { localStorage.setItem(key, val) } catch (e) { /* ignore */ }
}

// 默认语言中文、默认主题亮色
export const lang = ref(read(LANG_KEY) || 'zh')
export const theme = ref(read(THEME_KEY) || 'light')

export const dict = computed(() => I18N[lang.value] || I18N.zh)
export function t(key) { return dict.value[key] ?? key }

export function toggleLang() {
  lang.value = lang.value === 'zh' ? 'en' : 'zh'
}
export function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

// 同步 <html lang/data-theme>、title、description、localStorage
watchEffect(() => {
  const root = document.documentElement
  const d = I18N[lang.value] || I18N.zh
  root.lang = lang.value === 'zh' ? 'zh-CN' : 'en'
  root.setAttribute('data-theme', theme.value)
  document.title = d.title
  const meta = document.querySelector('meta[name="description"]')
  if (meta) meta.setAttribute('content', d.desc)
  store(LANG_KEY, lang.value)
  store(THEME_KEY, theme.value)
})

// 滚动进入视口时淡入
export function initReveal() {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    })
  }, { threshold: 0.08 })
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el) })
}
