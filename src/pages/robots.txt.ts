import type { APIRoute } from 'astro';
import { site } from '../data/cv';
import { textResponse } from '../lib/markdown';

// Abierto a buscadores y a rastreadores de IA (queremos que este CV se encuentre y se cite).
const aiAndSearchBots = [
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'Applebot-Extended',
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'CCBot',
  'Meta-ExternalAgent',
  'MistralAI-User',
];

export const GET: APIRoute = () =>
  textResponse(
    [
      ...aiAndSearchBots.flatMap((ua) => [`User-agent: ${ua}`, 'Allow: /', '']),
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${site.url}/sitemap-index.xml`,
      '',
    ].join('\n'),
  );
