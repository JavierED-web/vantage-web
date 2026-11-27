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

### WhatsApp

El número **no está en el código**. Defínelo en `.env` (o en las variables de entorno de Vercel/Netlify):

```
VITE_WHATSAPP_NUMBER=57XXXXXXXXXX
```

Solo dígitos, con indicativo de país. Si está vacío, los botones abren WhatsApp con el mensaje listo para que el usuario elija el contacto.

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
