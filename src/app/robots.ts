import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/lib/seo';

// Search and AI-answer crawlers are explicitly welcome, so Ivorris can appear in
// search results and AI assistant answers. Private routes stay off-limits.
const AI_CRAWLERS = [
	'Googlebot',
	'Bingbot',
	'GPTBot',
	'OAI-SearchBot',
	'ChatGPT-User',
	'ClaudeBot',
	'Claude-SearchBot',
	'Claude-User',
	'PerplexityBot',
	'Perplexity-User',
	'Google-Extended',
	'Applebot',
	'Applebot-Extended',
	'DuckAssistBot',
	'meta-externalagent',
	'Amazonbot',
	'CCBot',
];

export default function robots(): MetadataRoute.Robots {
	const disallow = ['/admin', '/api/'];
	return {
		rules: [{ userAgent: '*', allow: '/', disallow }, ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/', disallow }))],
		sitemap: absoluteUrl('/sitemap.xml'),
		host: absoluteUrl('/'),
	};
}
