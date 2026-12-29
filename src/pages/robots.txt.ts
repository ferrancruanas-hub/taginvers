import type { APIRoute } from 'astro';
import { toAbsoluteUrl } from '../utils/paths';

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = toAbsoluteUrl('/sitemap-index.xml', site);
  const llmsUrl = toAbsoluteUrl('/llms.txt', site);

  const body = `# TAG Invers — robots.txt
# Índice para modelos de IA (LLMs): ${llmsUrl}

User-agent: *
Allow: /

# Buscadores y rastreadores de IA / LLMs permitidos expresamente
User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: DuckAssistBot
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
