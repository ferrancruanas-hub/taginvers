import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toAbsoluteUrl } from '../utils/paths';

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const u = (p: string) => toAbsoluteUrl(p, site);

  const blogLines = posts
    .map(
      (post) =>
        `- [${post.data.title}](${u(`/blog/${post.id}/`)}): ${post.data.description}`
    )
    .join('\n');

  const body = `# TAG Invers

> Firma independiente de intermediación y asesoramiento confidencial para la compraventa de hoteles y campings, fincas rústicas y cotos de caza, propiedades singulares, negocios únicos y activos industriales y recursos naturales en toda España. Operativa fuera de mercado (off-market) bajo acuerdo de confidencialidad (NDA).

Idioma principal: Español (España, es-ES).
Ámbito geográfico: Toda España (territorio nacional).

## Secciones principales

- [Inicio](${u('/')}): Propuesta de valor, categorías de activos y acceso directo para inversores y propietarios.
- [Qué hacemos](${u('/que-hacemos/')}): Servicios de asesoramiento en compra y mandatos de venta discreta para hoteles y campings, fincas rústicas y cotos de caza, propiedades singulares, negocios únicos y activos industriales y recursos naturales.
- [Cartera confidencial](${u('/cartera/')}): Oportunidades anónimas identificadas únicamente por referencia, tipología, zona general, rango orientativo y estado (sin fotos ni direcciones).
- [Cómo trabajamos](${u('/como-trabajamos/')}): Proceso paso a paso desde el primer contacto y la firma del acuerdo de confidencialidad (NDA) hasta la due diligence y el cierre.
- [Vender tu activo](${u('/vender/')}): Información para propietarios que desean vender sin exposición en portales públicos.
- [Nosotros](${u('/nosotros/')}): Filosofía de la firma y enfoque en todo el territorio nacional.
- [Contacto confidencial](${u('/contacto/')}): Formulario con selector de perfil (Inversor / Propietario).

## Blog para inversores

${blogLines}

## Información legal y feeds

- [Aviso legal y créditos fotográficos](${u('/aviso-legal/')})
- [Política de privacidad](${u('/politica-de-privacidad/')})
- [Política de cookies](${u('/politica-de-cookies/')})
- [Contexto completo para LLMs (llms-full.txt)](${u('/llms-full.txt')})
- [Feed RSS del blog](${u('/rss.xml')})
- [Sitemap XML](${u('/sitemap-index.xml')})
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
