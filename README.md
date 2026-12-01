# Vantage Web · Agencia digital y portafolio

Sitio comercial de **Vantage Web**, estudio de diseño y desarrollo web. Incluye un portafolio con **8 demostraciones navegables**, cada una con su propia identidad visual.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS v4 · Lucide Icons.

## Ejecutar

```bash
npm install
cp .env.example .env    # y define VITE_WHATSAPP_NUMBER
npm run dev
npm run build
```

### Datos de contacto y dominio

Ningún dato de contacto está en el código. Se definen en `.env` (copia `.env.example`) o en las variables de entorno de Netlify:

| Variable | Uso |
|---|---|
| `VITE_WHATSAPP_NUMBER` | Indicativo + número, solo dígitos. Colombia: `57` + 10 dígitos. |
| `VITE_INSTAGRAM_URL` | Perfil oficial completo (`https://instagram.com/usuario`). Opcional. |
| `VITE_CONTACT_EMAIL` | Correo de contacto. Opcional. |
| `VITE_SITE_URL` | Dominio público. En Netlify, si falta, se usa la URL del sitio. |

Si el número de WhatsApp falta o no es válido, los botones llevan al formulario de contacto (no se generan enlaces rotos). Instagram y correo solo se muestran si están configurados. Toda la configuración vive en `src/config/site.ts`.

### SEO

El build genera `robots.txt`, `sitemap.xml` y la URL canónica a partir de `VITE_SITE_URL` (o de `URL` en Netlify). Cada ruta define su título y descripción con `useSeo` (`src/lib/seo.ts`).

## Estructura

```
src/
  config/site.ts           marca, WhatsApp, mensajes precargados, enlaces del menú
  data/projects.ts         fichas del portafolio (nombre, categoría, filtro, descripción…)
  data/content.ts          servicios, ventajas y proceso
  lib/router.tsx           router mínimo: "/" y "/demos/:slug"
  components/
    layout/                Navbar, Footer, WhatsAppButton
    sections/              Hero, Portfolio, PortfolioCard, PortfolioFilters, Services,
                           Benefits, Process, About, CTA, Contact
    ui/                    Button, Logo, Reveal, SectionHeading, DemoPreview (miniaturas en vivo)
  demos/
    registry.ts            registro de demos (portada + página bajo demanda)
    <demo>/Hero.tsx        portada: se usa como miniatura y como inicio de la demo
    <demo>/Page.tsx        página completa de la demo
  pages/                   Home y DemoPage (barra "DEMO" + volver + "Quiero un diseño así")
```

## Añadir una demo nueva

1. Crea `src/demos/mi-demo/Hero.tsx` y `Page.tsx`. Usa **container queries** (`@3xl:`, `@5xl:`) en lugar de `md:`/`lg:` para que la miniatura del portafolio se vea en versión escritorio.
2. Regístrala en `src/demos/registry.ts`.
3. Añade su ficha en `src/data/projects.ts`.

## Despliegue

Incluye `vercel.json` y `public/_redirects` (Netlify) para que las rutas `/demos/...` funcionen al recargar.

Todas las demos son **proyectos conceptuales**: marcas, datos y precios son ficticios. Fotografías de [Unsplash](https://unsplash.com).
