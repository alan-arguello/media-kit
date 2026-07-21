# Back to the Future Summit · Partner Brief

Media kit bilingüe en Next.js para las oportunidades de alianza del Back to the Future Summit durante SF Tech Week 2026.

## Desarrollo

```bash
npm install
npm run dev
```

La ruta raíz detecta el idioma del navegador y redirige automáticamente a `/en` o `/es`.

## Vercel

Vercel detecta Next.js y usa la configuración incluida. Al conectar un dominio propio, define:

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

Esta URL se usa para canonical, sitemap, robots y datos estructurados. Si no se define, el proyecto utiliza automáticamente `VERCEL_PROJECT_PRODUCTION_URL`.
