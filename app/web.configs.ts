// 网站配置
const defaultConfig = {
  // 网站标题
  webTitle: 'Suika Game – Watermelon Game Online (English)',
  // 网站标题模板
  metaTitleTemplate: 'Suika Game',
  // 网站描述 meta description
  metaDescription: 'Suika Game – Watermelon Game Online (English): Play free, merge fruits, discover tricks, guides, and high-score tips for the addictive watermelon puzzle game.',
  // 网站关键词
  metaKeywords: 'Suika Game, Watermelon Game, online game, free game, puzzle game',
  // 网站邮箱
  webEmail: 'support@suikagame.me',
  // 网站地址
  webUrl: 'suikagame.me',
  // 网站 logo
  webLogo: 'logo',
  // 关于我们
  aboutUs: 'Suika Game is a physics-based puzzle game where you have to deal with space, time, and gravity. Also known as the "Watermelon Game", it is the ultimate combination of strategy and fun with easy-to-understand rules and gameplay.',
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
  
  // TikTok Pixel Track
  // ttq: '',
  // Facebook Track
  // fbq: '',
  // Bigo Track
  // bigo: '',
  // AdScore
  // adScore: ''
}


export default {
  localhost: defaultConfig,
 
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
