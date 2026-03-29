// 网站配置
const defaultConfig = {
  // 网站标题
  webTitle: 'Play 2048 Online Free – HTML5 Puzzle & Arcade Games',
  // 网站标题模板
  metaTitleTemplate: '2048 Game',
  // 网站描述 meta description
  metaDescription: 'Play 2048 online free and explore hundreds of HTML5 games including puzzle, arcade, card, idle, word, physics, and multiplayer games.',
  // 网站关键词
  metaKeywords: '2048 online, play 2048, free HTML5 games, puzzle games',
  // 网站邮箱
  webEmail: 'support@game-2048.org',
  // 网站地址
  webUrl: 'game-2048.org',
  // 网站 logo
  webLogo: 'logo',
  // 关于我们
  aboutUs: 'Game-2048.org shares the popular puzzle game 2048 online. The site offers the classic 2048 game in an HTML5 format, allowing for smooth and responsive gameplay on various devices.',
  // 广告验证代码
  adVerificationCode: '',
  // Google AdSense
  adSense: {
    clientId: 'ca-google',
    ads: 'template ads.txt',
    home_1: { 'data-ad-slot': 'home_1' },
    home_2: { 'data-ad-slot': 'home_2' },
    home_3: { 'data-ad-slot': 'home_3' },
    detail_1: { 'data-ad-slot': 'detail_1' },
    detail_2: { 'data-ad-slot': 'detail_2' },
    read_1: { 'data-ad-slot': 'read_1' },
    list_1: { 'data-ad-slot': 'list_1' },
    list_2: { 'data-ad-slot': 'list_2' },
  },
}


export default {
  localhost: defaultConfig,
  'game-2048.org': defaultConfig,
} as {
  [key: string]: WebConfig
}

type DefaultConfig = typeof defaultConfig

export type WebConfig = Omit<DefaultConfig, 'adSense' | 'adExchange' | 'ttq' | 'fbq' | 'bigo' | 'adScore'> & {
  adSense?: Partial<DefaultConfig['adSense']>
  ttq?: string
  fbq?: string
  bigo?: string
  kwai?: string
  adScore?: string
  // 新增字段
  adVerificationCode?: string
}
