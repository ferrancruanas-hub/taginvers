import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { es } from '../i18n/es';
import { toAbsoluteUrl } from '../utils/paths';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const blogUrl = toAbsoluteUrl('/blog/', site);
  const feedUrl = toAbsoluteUrl('/rss.xml', site);

  const itemsXml = posts
    .map((post) => {
      const link = toAbsoluteUrl(`/blog/${post.id}/`, site);
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(post.data.description)}</description>
      <category>${escapeXml(post.data.category)}</category>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${es.brand.name} — Blog para inversores`)}</title>
    <link>${escapeXml(blogUrl)}</link>
    <description>${escapeXml(es.footer.description)}</description>
    <language>es-ES</language>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
