// 站点内容数据：后续新增/调整内容只需修改本文件，无需改动组件结构。
// 需要翻译的文案用 i18n key（见 composables/useSite.js 的 I18N）。

// 演示入口可指向应用子路径，卡片只展示域名。
function liveDemo(url, descKey) {
  return { url, host: new URL(url).hostname, descKey }
}

export const featured = [
  {
    num: '01', kind: 'FLAGSHIP', name: 'Kratos Admin', code: 'kratos-admin', descKey: 'p.admin',
    tags: [
      { text: 'Go', g: true }, { text: 'Kratos v3', g: true }, { text: 'Vue' },
      { text: 'uni-app' }, { text: 'Taro' }, { text: 'MCP' }, { text: 'MySQL / Redis' }
    ],
    demo: liveDemo('https://admin.liujit.cn', 'demo.admin'),
    source: 'https://github.com/liujitcn/kratos-admin'
  },
  {
    num: '02', kind: 'PLATFORM', name: 'Kratos Kube', code: 'kratos-kube', descKey: 'p.kube',
    tags: [
      { text: 'Go', g: true }, { text: 'Kubernetes', g: true }, { text: 'Traefik' },
      { text: 'Vue' }, { text: 'uni-app' }, { text: 'Taro' }
    ],
    demo: liveDemo('https://kube.liujit.cn', 'demo.kube'),
    source: 'https://github.com/liujitcn/kratos-kube'
  },
  {
    num: '03', kind: 'COMMERCE', name: 'Kratos Shop', code: 'kratos-shop', descKey: 'p.shop',
    tags: [
      { text: 'Go', g: true }, { text: 'Kratos', g: true }, { text: 'Vue' },
      { text: 'uni-app' }, { text: 'Taro' }, { text: 'WeChat' }, { text: 'Gorse' }
    ],
    demo: liveDemo('https://shop.liujit.cn', 'demo.shop'),
    source: 'https://github.com/liujitcn/kratos-shop'
  },
  {
    num: '04', kind: 'FINANCE', name: 'Kratos Nest Ledger', code: 'kratos-nest-ledger', descKey: 'p.ledger',
    tags: [
      { text: 'Go', g: true }, { text: 'Kratos v3', g: true }, { text: 'Vue' },
      { text: 'uni-app x' }, { text: 'MySQL' }, { text: 'PostgreSQL' }
    ],
    demo: liveDemo('https://ledger.liujit.cn/uni-app', 'demo.ledger'),
    source: 'https://github.com/liujitcn/kratos-nest-ledger'
  },
  {
    num: '05', kind: 'EDUCATION', name: 'Kratos Edu', code: 'kratos-edu', descKey: 'p.edu',
    tags: [
      { text: 'Go', g: true }, { text: 'Kratos', g: true }, { text: 'Vue' },
      { text: 'uni-app' }, { text: 'Taro' }
    ],
    source: 'https://github.com/liujitcn/kratos-edu'
  }
]

export const libs = [
  { name: 'kratos-core', lang: 'Go', descKey: 'lib.core', url: 'https://github.com/liujitcn/kratos-core' },
  { name: 'kratos-kit', lang: 'Go', descKey: 'lib.kit', url: 'https://github.com/liujitcn/kratos-kit' },
  { name: 'gorm-kit', lang: 'Go', descKey: 'lib.gorm', url: 'https://github.com/liujitcn/gorm-kit' },
  { name: 'go-scripts', lang: 'Go', descKey: 'lib.scripts', url: 'https://github.com/liujitcn/go-scripts' },
  { name: 'go-utils', lang: 'Go', descKey: 'lib.utils', url: 'https://github.com/liujitcn/go-utils' },
  { name: 'weixin-mp', langKey: 'lib.mp.lang', descKey: 'lib.mp', url: 'https://github.com/liujitcn/weixin-mp' }
]

export const demos = featured.map(project => project.demo).filter(Boolean)
