// SEO & Entity Modeling Configuration
export const SITE_CONFIG = {
  name: '机场指南针',
  englishName: 'AirportCompass',
  siteUrl: 'https://jichangznz.blog',
  titleSuffix: ' - 机场指南针 | 2026 机场推荐与实测导航',
  defaultTitle: '机场推荐 2026 | 稳定机场推荐 · 便宜机场推荐 · 专线机场推荐 - 机场指南针',
  defaultDescription: '2026 机场推荐与稳定机场推荐权威实测榜单：专注便宜机场推荐、专线机场推荐（IEPL/IPLC）、高速机场推荐与靠谱老牌机场推荐。提供晚高峰千兆测速、原生IP解锁检测与跑路风险预警。',
  keywords: [
    '机场推荐', '稳定机场推荐', '便宜机场推荐', '专线机场推荐',
    '机场推荐 2026', '2026 机场推荐', '高速机场推荐', '好用机场推荐',
    '靠谱机场推荐', '老牌机场推荐'
  ],
  author: {
    name: '机场极客实验室 (Compass Tech Lab)',
    url: 'https://jichangznz.blog/about',
    avatar: 'https://jichangznz.blog/avatar.webp',
    description: '深耕网络穿透、跨境专线架构、BGP拓扑及网络协议优化8年，累计实测超过200+主流机场服务商。',
  },
  publisher: {
    name: '机场指南针评测网',
    logo: 'https://jichangznz.blog/logo.png',
  },
  social: {
    telegramChannel: 'https://t.me/shandianjiaoliu',
    telegramGroup: 'https://t.me/shandianjiaoliu',
    twitter: 'https://x.com/jichangcompass',
    github: 'https://github.com/jichangcompass',
  },
  // Conversion & Disclosure
  disclosure: '声明：本站提供客观独立的技术性能测试报告。为维持持续的高频节点监控与服务器集群运营，部分链接包含赞助商推广代码（Affiliate Link）。若您通过本站链接选购，我们可能会获得小额佣金，这不会增加您的任何额外购买成本，并将促使我们提供更严谨的评测数据。',
  updateYear: 2026,
  geoTargetCountry: 'CN',
  defaultLanguage: 'zh-CN',
};

export const NAVIGATION_LINKS = [
  { name: '🔥 本月精选排行', href: '/#ranking' },
  { name: '⚡ 专线机场对比', href: '/rankings/iepl-airports' },
  { name: '🤖 ChatGPT/AI首选', href: '/rankings/chatgpt-airports' },
  { name: '💰 高性价比平价', href: '/rankings/cheap-airports' },
  { name: '📚 客户端教程', href: '/wiki' },
  { name: '🧭 全站机场库', href: '/airports' },
];

export const CATEGORIES = [
  { id: 'all', name: '全部机场' },
  { id: 'iepl', name: 'IEPL/IPLC专线' },
  { id: 'chatgpt', name: 'AI/ChatGPT解锁' },
  { id: 'streaming', name: '4K/8K流媒体' },
  { id: 'budget', name: '性价比平价' },
  { id: 'gaming', name: '低延迟游戏' },
  { id: 'volume', name: '按量计费/不限时' },
];

