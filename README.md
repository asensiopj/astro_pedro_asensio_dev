# pedroasensio.dev

CV / portfolio bilingüe (ES/EN) de **Pedro José Asensio Gálvez**, hecho con [Astro](https://astro.build) y desplegado en Cloudflare.

- 100 % estático. Pesa menos de 50 KB de HTML+CSS y solo lleva un poco de JS (tema, email e imprimir).
- SEO completo:
  - `hreflang` y `canonical`;
  - JSON-LD `ProfilePage` + `Person`;
  - Open Graph;
  - sitemap.
- Optimizado para LLMs: `/llms.txt`, `/llms-full.txt`, `/cv.md`, `/en/cv.md` y un `robots.txt` abierto a los bots de IA.
- "Descargar CV" genera un PDF A4 con la identidad de la web: cabecera oscura con foto, color de acento y timeline. No hay que mantener ningún PDF aparte, y el archivo se guarda como `CV_Pedro_Asensio_Galvez_ES/EN`.
- Panel de personalización para el visitante: tema, color de acento, esquinas y líneas. Se guarda en `localStorage`, sin cookies.
- Índice lateral de secciones con scroll-spy (a partir de 1280 px).
- CSP con hashes generada por Astro y cabeceras de seguridad en `public/_headers`.

## Estructura

```
src/data/cv.ts        ← ÚNICA fuente de verdad del contenido (ES/EN)
src/i18n/ui.ts        textos de la interfaz
src/lib/              JSON-LD (seo.ts), CV en Markdown (markdown.ts) y preferencias visuales (prefs.ts)
src/components/       Header, Hero, Section, Timeline, TagList, Footer, Customizer, SectionRail
src/pages/            [...lang].astro (/ y /en/), [...lang]/cv.md.ts, llms*.txt, robots.txt, 404
scripts/prepare-images.mjs   recorte del retrato y la imagen OG desde images/ (no versionado)
```

Para actualizar el CV, edita solo `src/data/cv.ts`. La web, el JSON-LD, `llms.txt` y `cv.md` se regeneran solos en el build.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + build → dist/
npm run preview
npm run images     # regenera src/assets/portrait.jpg y public/og.jpg (requiere images/ en local)
npm run cf:dev     # sirve dist/ como lo hará Cloudflare (cabeceras, 404)
```

Requiere Node ≥ 22.12 (ver `.nvmrc`).

## Despliegue en Cloudflare

Recomendado: **Workers Builds**, conectado a GitHub.

1. En Cloudflare, ve a **Workers & Pages**, pulsa **Create** y elige **Import a repository**. Selecciona este repo.
2. Configura el build:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
3. El dominio `pedroasensio.dev` ya está declarado en `wrangler.jsonc` como `custom_domain`. La zona tiene que estar en la misma cuenta de Cloudflare.
4. Cada push a `main` despliega a producción, y cada rama genera una URL de preview.

Despliegue manual alternativo: `npx wrangler login` y después `npm run deploy`.

No hay secretos en el repo. Si en el futuro hacen falta, van como variables o secretos del Worker en Cloudflare (o en `.dev.vars` en local, que está en `.gitignore`).

### Ajustes del dominio en Cloudflare (importantes para SEO e IA)

- **AI Crawl Control / "Block AI bots"**: desactívalo para que GPTBot, ClaudeBot, PerplexityBot y el resto puedan leer el CV.
- **Managed robots.txt**: desactívalo para que se sirva el `robots.txt` del sitio.
- **Email Routing**: crea `hola@pedroasensio.dev` y reenvíalo a tu buzón. El alias se configura en `person.email` dentro de `src/data/cv.ts`.
- Opcional: redirige `www.pedroasensio.dev` a `pedroasensio.dev` con una Redirect Rule.

### Después del primer despliegue

- Da de alta el dominio en Google Search Console y en Bing Webmaster Tools, y envía `https://pedroasensio.dev/sitemap-index.xml`.
- Valida los datos estructurados con el [Rich Results Test](https://search.google.com/test/rich-results) y con [validator.schema.org](https://validator.schema.org).
- Pon `https://pedroasensio.dev` como web en tu perfil de LinkedIn. Así el `sameAs` del JSON-LD queda enlazado en los dos sentidos.

## Privacidad

En la web solo hay datos de contacto públicos: LinkedIn y el email del dominio, que se ensambla en el navegador. El teléfono y el email personal no se publican ni se guardan en el repo. Las fotos originales (`images/`) tampoco se versionan.
