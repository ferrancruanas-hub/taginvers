# TAG Invers

Sitio web estático de **TAG Invers**, firma de intermediación y asesoramiento confidencial en compraventa de hoteles, propiedades singulares y negocios únicos en Cataluña y la Costa Brava.

## Desarrollo local

```bash
npm install
npm run dev
```

Compilación de producción (incluye validación de tipos y esquemas):

```bash
npm run build
```

## Cómo actualizar Cartera y Blog (sin tocar el diseño)

- **Cartera (`src/content/portfolio/*.json`)**: cada archivo representa una oportunidad estrictamente anónima con únicamente 5 campos controlados (`referenceCode`, `assetType`, `area`, `priceRange`, `status`) más `order`. El esquema rechaza cualquier campo adicional.
- **Blog (`src/content/blog/es/*.md`)**: cada artículo es un archivo Markdown con `draft: true | false`, `category` y `sources` obligatorias. Los borradores con `draft: true` no se publican en la web.

## Configuración pendiente (`[PENDING]`)

- **Formulario de contacto**: sustituye `FORM_ENDPOINT = '[PENDING]'` en `src/pages/contacto.astro` por la URL pública de Formspree o Web3Forms.
- **Datos legales, equipo y contacto directo**: actualiza los marcadores `[PENDING]` en `src/pages/nosotros.astro`, `src/pages/aviso-legal.astro`, `src/pages/politica-de-privacidad.astro` y `src/components/Footer.astro`.
- **Borradores de blog con IA**: añade el secreto `GEMINI_API_KEY` en *Settings → Secrets and variables → Actions* y ejecuta manualmente el workflow **Generate AI Blog Draft** desde la pestaña *Actions*.

## Migración a dominio propio

Consulta [CUSTOM_DOMAIN.md](./CUSTOM_DOMAIN.md) para pasar de `ferrancruanas-hub.github.io/taginvers` a `taginvers.com`.
