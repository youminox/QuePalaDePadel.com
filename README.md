# QuePalaDePadel.com

Guía especializada en pádel para jugadores principiantes, intermedios y profesionales de España y Latinoamérica, con experiencia de portada **scroll-film** adaptada de **Ravel**, **Recomendador Interactivo de Palas**, arquitectura SEO de **340 artículos verificados (0% canibalización)**, bóveda ISR en Vercel (`revalidate = 86400`), **Amazon Afiliados** y **Chat IA en español**.

## Características Principales
- **Home Cinemática Scroll-Film (Estilo Ravel adaptado al Pádel):** Tipografía `Hanken Grotesk` (`600` y `900`), paleta `--ink: #100d0c` / `--paper: #ece0d8` / `--red: #c8101a` / `--cobalt: #0a2a9c` / `--ochre: #7a4a00`, escenario `700svh` con captura `requestVideoFrameCallback` y curva Hermite monótona, 5 overlays deslizantes en español, rail lateral con pelota en rotación y trayectoria SVG autodibujada (`stroke-dashoffset`) hacia las filas de Potencia y Control.
- **Recomendador Interactivo de Palas (`/recomendador/` y Home):** Filtra en tiempo real por **6 variables biomecánicas** (nivel de experiencia, estilo de juego, peso y prevención de epicondilitis, forma, balance y presupuesto) entre 24 modelos reales de Bullpadel, Nox, Adidas, Head, Babolat, Wilson, Siux y Royal Padel.
- **340 Artículos SEO Verificados (0% Canibalización):**
  - **180 artículos transaccionales** (`18` rankings pilares, `16` guías de marca, `42` guías por tipo/presupuesto, `25` comparativas VS y `79` análisis individuales de modelo en Amazon), con extensión mínima estricta de **1,100 palabras**.
  - **160 artículos informativos** basados en tendencias de **Google Trends** en español (técnica de golpes, táctica, materiales carbono/EVA, prevención de lesiones, mantenimiento y reglamento FIP), con mínimo estricto de **850 palabras** y **0 imágenes**.
  - **Exactamente 20 fotografías realistas `.webp < 100 KB`** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`) exclusivamente en 20 artículos transaccionales destacados del Día 1, exhibidos en la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0`):** **68 artículos (20%)** activos desde el Día 1 repartidos en los 8 clusters + **272 artículos (80%)** en bóveda liberándose automáticamente a **2–3 artículos diarios (68/mes = 20% mensual)** durante 120 días en orden Round-Robin, con soporte para `VAULT_PAUSE_UNTIL`.
- **Monetización Amazon Afiliados y Google AdSense:** Geolocalización automática España (`charlielingan-21`, `amazon.es`) y USA/Latinoamérica (`charlielingan-20`, `amazon.com`) con `rel="nofollow sponsored"`, más Auto Ads (`ca-pub-1070738569472471`) y `public/ads.txt`.
- **Chat IA en Español (`gpt-4o-mini`):** Conectado a Supabase (`quepaladepadel-chat`) y administrable con estadísticas en `charlielingan.com/admin`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/manage_vault.mjs status` — Estado en tiempo real de la bóveda ISR y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente artículos de la bóveda
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización del mapa de 340 artículos
- `node scripts/rebuild-article-index.mjs` — Reconstruir índice ligero `data/article-index.json` y conteos de palabras
- `node scripts/validate-articles.mjs` — Validación SEO, extensión, clichés de IA y enlaces de los 340 artículos
- `node scripts/audit-site.mjs` — Auditoría integral de archivos, 20 imágenes WebP `< 100 KB`, legal, propietario y bundle cliente
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
