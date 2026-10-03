# Portafolio de Benjamín Omori

Frontend estático con Next.js App Router, React, TypeScript, Tailwind CSS, Lucide y Simple Icons. No incluye backend, autenticación, API ni base de datos.

## Desarrollo

Requiere Node.js 22 o superior.

```sh
npm install
npm run dev
```

Abre http://localhost:3000. Para verificar y generar la versión de producción:

```sh
npm run lint
npm run build
```

El build exporta el sitio estático a `out/`. Las imágenes usan `next/image` con dimensiones explícitas y lazy loading; `unoptimized` permite servirlas sin un servidor de imágenes.

## Estructura

- `src/app`: página, layout, estilos, metadata, sitemap y robots.
- `src/components/layout`: navegación, footer, contacto flotante y reveal.
- `src/components/sections`: secciones e interacciones del portafolio.
- `src/components/ui`: componentes reutilizables y logos de tecnologías.
- `src/data`: contenido editable, separado de la presentación.
- `src/types`: contratos de datos.
- `src/utils`: construcción de enlaces de contacto.
- `public/projects`: vistas previas locales, reemplazables por capturas reales.

## Personalizar antes de publicar

1. Completar `github` y `linkedin` en `src/data/profile.ts`. Los enlaces no se muestran como activos mientras no existan URLs verificadas.
2. Incorporar empresas, cargos y períodos reales en `src/data/experience.ts`. La timeline se genera automáticamente.
3. Completar institución, fecha y credenciales en `src/data/certifications.ts`; quitar `pending` cuando se verifiquen los datos. Los botones de credencial solo aparecen con URL.
4. Sustituir los dos conceptos de ejemplo de `src/data/projects.ts` por trabajos reales. El portafolio actual es el único proyecto real incluido. Agregar capturas en `public/projects/` y sus rutas en los datos. `demoUrl` y `githubUrl` son opcionales. Nuevos proyectos solo requieren modificar este archivo de datos (y agregar su imagen si corresponde).
5. Reemplazar `public/og-image.png` por la imagen definitiva de 1200 × 630.
6. Configurar `NEXT_PUBLIC_SITE_URL` con el dominio público real antes del build. Sin dominio configurado, no se inventa un canonical y el sitemap queda vacío; los previews locales usan localhost.

Supabase aparece exclusivamente como una habilidad declarada; no se instala ni conecta.

## GitHub y Netlify

Subir este directorio a un repositorio de GitHub y conectarlo con Netlify. `netlify.toml` configura `npm run build` y el directorio `out`. Establecer `NEXT_PUBLIC_SITE_URL` en las variables de entorno de Netlify con la URL final HTTPS y volver a desplegar. No se necesitan secretos ni servicios externos.

La publicación y la creación del repositorio quedan para una etapa posterior.

## Accesibilidad e interacción

Navegación por anchors, sección activa, menú móvil, enlace para saltar al contenido, foco visible, controles táctiles de al menos 44 px, filtros con `aria-pressed`, estados vacíos, modal nativo con foco contenido, cierre por Escape/X/fondo y restauración del foco, bloqueo de scroll y `prefers-reduced-motion`.

Las animaciones se limitan a entradas y hover. No se usan trackers, fuentes remotas, fotos externas ni animaciones continuas.
