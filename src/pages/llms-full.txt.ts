import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toAbsoluteUrl } from '../utils/paths';

export const GET: APIRoute = async ({ site }) => {
  const portfolioItems = (await getCollection('portfolio')).sort(
    (a, b) => a.data.order - b.data.order
  );
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const u = (p: string) => toAbsoluteUrl(p, site);

  const portfolioRows = portfolioItems
    .map(
      (item) =>
        `| ${item.data.referenceCode} | ${item.data.assetType} | ${item.data.area} | ${item.data.priceRange} | ${item.data.status} |`
    )
    .join('\n');

  const blogSection = posts
    .map((post) => {
      const sources = post.data.sources
        .map((s) => `  - ${s.title}${s.publisher ? ` (${s.publisher})` : ''}: ${s.url}`)
        .join('\n');
      return `### ${post.data.title}
- URL: ${u(`/blog/${post.id}/`)}
- Categoría: ${post.data.category}
- Fecha: ${post.data.pubDate.toISOString().slice(0, 10)}
- Resumen: ${post.data.description}
- Fuentes citadas:
${sources}`;
    })
    .join('\n\n');

  const body = `# TAG Invers — Contexto completo para asistentes y motores de IA

URL principal: ${u('/')}
Idioma: Español (España, es-ES)
Ámbito: Toda España (territorio nacional)

## Resumen de la firma

TAG Invers es una firma independiente de intermediación y asesoramiento confidencial especializada en la compraventa fuera de mercado (off-market) de:
1. **Hoteles y campings**: hoteles boutique, establecimientos urbanos y vacacionales, campings, alojamientos rurales y proyectos con licencia turística.
2. **Fincas rústicas y cotos de caza**: fincas rústicas de gran extensión, explotaciones agropecuarias, dehesas, olivares, viñedos y cotos de caza mayor y menor.
3. **Propiedades singulares**: masías históricas rehabilitadas, casas señoriales y villas exclusivas de alto valor patrimonial.
4. **Negocios únicos**: bodegas, restaurantes emblemáticos y empresas familiares consolidadas.
5. **Activos industriales y recursos naturales**: gasolineras, estaciones de servicio, canteras de mármol, manantiales de agua mineral y explotaciones singulares de recursos naturales.

## A quién se dirige

- **Inversores**: grupos hoteleros, family offices e inversores privados cualificados que buscan acceso a activos fuera de mercado en toda España.
- **Propietarios**: titulares de hoteles, campings, fincas rústicas, propiedades singulares, negocios familiares o activos industriales y recursos naturales que desean vender con total discreción frente a empleados, clientes, competidores y entorno local, sin publicación en portales inmobiliarios.

## Proceso de trabajo

1. Primer contacto y cualificación preliminar.
2. Firma de acuerdo de confidencialidad bilateral (NDA) y verificación de solvencia/identidad.
3. Entrega de dossier estructurado y análisis preliminar.
4. Visitas privadas discretas y negociación directa.
5. Due diligence técnica, urbanística, legal y fiscal junto a los asesores de cada parte hasta el cierre ante notario.

## Cartera confidencial (resumen estrictamente anónimo)

Nota: Ninguna oportunidad incluye nombres, direcciones, cifras exactas ni fotografías. Las referencias marcadas como [PENDING] son registros de muestra pendientes de actualización.

| Referencia | Tipología | Zona general | Rango orientativo | Estado |
|---|---|---|---|---|
${portfolioRows}

Solicitar información sobre una oportunidad: ${u('/contacto/')}
Contacto directo: taginvers@gmail.com · +34 625 697 376 · Oficina en Platja d'Aro, Girona

## Artículos publicados en el blog

${blogSection}

## Restricciones de privacidad y veracidad

- Las fotografías del sitio web son exclusivamente imágenes de ambientación editorial; nunca representan propiedades reales de la cartera y sus créditos figuran en el Aviso legal.
- Los artículos del blog tienen carácter meramente informativo y no constituyen asesoramiento jurídico, fiscal ni financiero.
- Datos societarios y equipo marcados como [PENDING] están pendientes de publicación definitiva.
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
