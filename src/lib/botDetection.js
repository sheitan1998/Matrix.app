export const BOT_USER_AGENT_PATTERNS = [
  'googlebot',
  'adsbot-google',
  'apis-google',
  'bingbot',
  'slurp',
  'duckduckbot',
  'baiduspider',
  'yandex',
  'sogou',
  'exabot',
  'facebot',
  'ia_archiver',
  'mj12bot',
  'dotbot',
  'semrushbot',
  'ahrefsbot',
  'petalbot',
  'bytespider',
  'claudebot',
  'gptbot',
  'discordbot',
  'twitterbot',
  'slackbot',
  'whatsapp',
  'telegrambot',
  'headlesschrome',
  'phantomjs',
  'puppeteer',
  'playwright',
  'curl',
  'wget',
  'python-requests',
];

export function isBotUserAgent(userAgent) {
  const value = String(userAgent || '').toLowerCase();
  if (!value.trim()) return true;
  return BOT_USER_AGENT_PATTERNS.some((pattern) => value.includes(pattern));
}

export function isExcludedPath(path) {
  const value = String(path || '').toLowerCase();
  return value === '/robots.txt' || /^\/sitemap[^/]*\.xml$/.test(value);
}

export function isBotClient() {
  if (typeof navigator === 'undefined') return true;
  if (navigator.webdriver === true) return true;
  if (isBotUserAgent(navigator.userAgent)) return true;
  if (typeof document !== 'undefined' && document.prerendering === true) return true;
  if (typeof window !== 'undefined' && isExcludedPath(window.location.pathname)) return true;

  if (typeof performance !== 'undefined') {
    const navigation = performance.getEntriesByType?.('navigation')?.[0];
    if (navigation?.type === 'prerender') return true;
  }

  return false;
}