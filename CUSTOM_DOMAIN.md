# Migración a dominio personalizado (`taginvers.com`)

Cuando el sitio pase de `https://ferrancruanas-hub.github.io/taginvers` al dominio definitivo `https://taginvers.com`, sigue estos pasos:

1. **Archivo CNAME**: Crea `public/CNAME` con el contenido exacto:
   ```text
   taginvers.com
   ```
2. **Configuración de Astro**: En `astro.config.mjs`, actualiza:
   ```js
   site: 'https://taginvers.com',
   base: '/',
   ```
   (Todos los enlaces internos y recursos usan `withBase()`, por lo que se adaptarán automáticamente).
3. **DNS**: Configura en tu proveedor de dominio los registros `A` apuntando a las IP de GitHub Pages (y opcionalmente `CNAME` `www` → `ferrancruanas-hub.github.io`).
4. **GitHub Pages**: En *Settings → Pages*, añade `taginvers.com` como Custom domain y activa **Enforce HTTPS**.
5. **Formulario de contacto**: Actualiza los orígenes permitidos (*Allowed Origins*) en tu proveedor de formularios (Formspree / Web3Forms) para incluir `https://taginvers.com`.
