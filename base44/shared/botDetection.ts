const BOT_USER_AGENT_PATTERNS = [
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

export function isBotUserAgent(userAgent: string): boolean {
  const value = String(userAgent || '').toLowerCase();
  if (!value.trim()) return true;
  return BOT_USER_AGENT_PATTERNS.some((pattern) => value.includes(pattern));
}

export function isExcludedPath(path: string): boolean {
  const value = String(path || '').toLowerCase();
  return value === '/robots.txt' || /^\/sitemap[^/]*\.xml$/.test(value);
}

export function isBotRequest(req: Request): boolean {
  if (req.method === 'HEAD') return true;

  const purpose = `${req.headers.get('purpose') || ''} ${req.headers.get('sec-purpose') || ''}`.toLowerCase();
  if (purpose.includes('prefetch') || purpose.includes('prerender')) return true;

  return isBotUserAgent(req.headers.get('user-agent') || '');
}