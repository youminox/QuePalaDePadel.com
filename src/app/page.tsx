import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import RavelPadelScrollFilm from "@/components/home/RavelPadelScrollFilm";
import PadelRacketRecommender from "@/components/PadelRacketRecommender";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Recomendador de Palas de Pádel y Comparativas en Amazon`,
  description:
    "Encuentra tu pala de pádel ideal según nivel, estilo, peso, forma, balance y presupuesto. Comparativas honestas de Bullpadel, Nox, Adidas, Head, Babolat y Wilson en Amazon España y Latam.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Recomendador de Palas de Pádel y Guías Técnicas`,
    description:
      "Guía especializada de pádel para España y Latinoamérica: recomendador interactivo, comparativas de palas, zapatillas, pelotas, paleteros y guías de técnica y prevención de lesiones.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué forma de pala de pádel debo elegir según mi nivel?",
    a: "Si eres principiante o priorizas consistencia y defensa, elige forma redonda con balance bajo y punto dulce amplio (Nox ML10 Pro Cup, Bullpadel Indiga CTR, Adidas Drive Light). Para nivel intermedio o polivalente, la forma lágrima/híbrida (Nox AT10 18K Alum, Head Speed Pro, Bullpadel Neuron) equilibra control y pegada. La forma diamante y balance alto (Bullpadel Hack 04, Vertex 04, Babolat Technical Viper) exige técnica avanzada para exprimir el remate sin cargar el brazo.",
  },
  {
    q: "¿Cuánto debe pesar mi pala de pádel para evitar epicondilitis?",
    a: "La mayoría de jugadores aficionados rinden mejor entre 355 y 368 gramos (con overgrip y protector instalados suelen sumarse 15–18 g extra). Si sufres molestias en el codo (epicondilitis), busca un peso por debajo de 360 g, balance bajo hacia el puño y núcleo elástico de polietileno o EVA Soft (Royal Padel M27 Poly, Nox ML10 Pro Cup, Head Zephyr UL).",
  },
  {
    q: "¿Qué diferencia hay entre fibra de carbono 3K, 12K y 18K en una pala?",
    a: "El número K indica cuántos miles de filamentos componen cada hebra trenzada. Sin embargo, la dureza final no depende solo de la K, sino también del gramaje, las resinas y la densidad de la goma EVA interna. En general, las caras de fibra de vidrio ofrecen mayor elasticidad y salida de bola fácil, mientras que el carbono (3K, 12K, 18K aluminizado) aporta mayor precisión y potencia en impactos rápidos.",
  },
  {
    q: "¿Qué suela de zapatillas de pádel conviene según la pista?",
    a: "En pistas tradicionales de césped fibrilado con bastante arena suelta, la suela Clay (espiga profunda) ofrece el mejor agarre controlado y deslizamiento seguro. En pistas modernas de césped monofilamento rizado (estilo Premier Padel / Mondo sin arena visible), las suelas híbridas o específicas New Padel (Babolat Jet Premura 2, Bullpadel Vibram, Head Motion Pro) evitan bloqueos bruscos de rodilla y tobillo.",
  },
];

function resolveLocalOrFallback(slug: string, fallbackStill: string): string {
  const localAbs = path.join(process.cwd(), "public", "images", "articles", `${slug}.webp`);
  if (fs.existsSync(localAbs)) {
    return `/images/articles/${slug}.webp`;
  }
  return fallbackStill;
}

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const potenciaImg = resolveLocalOrFallback(
    "mejores-palas-padel-potencia",
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261219_063120_472f37d8-4676-4b47-92c5-c2ea2a90af2f_min.webp"
  );
  const controlImg = resolveLocalOrFallback(
    "mejores-palas-padel-control",
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261219_063121_9820d9ed-f58a-436f-a516-14f60dab80fe_min.webp"
  );

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Pinned 700svh Ravel Scroll-Film + Self-Drawing Trajectory Archetypes */}
      <RavelPadelScrollFilm potenciaImg={potenciaImg} controlImg={controlImg} />

      {/* 2. Interactive 6-Variable Padel Racket Recommender */}
      <PadelRacketRecommender publishedSlugs={publishedSlugs} />

      {/* 2b. Live Amazon Creators API ES Showcase */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 3. Mandatory Home Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="destacados"
          className="scroll-mt-24 border-b border-[#100d0c]/12 bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
                  Selección Visual Editorial · {featuredWithPhotos.length} Comparativas Destacadas
                </span>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] leading-[0.9] text-[#100d0c] sm:text-6xl">
                  Rankings y Análisis en Amazon.
                </h2>
                <p className="mt-3 text-base text-[#4b423d]">
                  Las comparativas más consultadas y análisis modelo por modelo de Bullpadel, Nox, Adidas, Head, Babolat, Wilson, Siux y Asics en Amazon España y USA/Latinoamérica.
                </p>
              </div>
              <Link href="/guias/" className="more self-start sm:self-end">
                Ver todas las guías ({published.length})
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="qpdp-card group flex flex-col overflow-hidden rounded-3xl border border-[#100d0c]/12 bg-[#f6efe9]/65"
                >
                  <div className="relative overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#100d0c]/90 px-2.5 py-1 text-[10px] font-black uppercase text-[#ece0d8]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#4b423d] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#100d0c]/10 pt-3 text-xs font-black text-[#100d0c]">
                      <span className="text-[#5b504a]">{item.readTime}</span>
                      <span className="text-[#c8101a] group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. 8 Thematic Cluster Silos */}
      <section id="categorias" className="scroll-mt-24 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
              Arquitectura Temática en 8 Silos Especializados
            </span>
            <h2 className="mt-2 text-4xl font-black tracking-[-0.05em] leading-[0.9] text-[#100d0c] sm:text-6xl">
              Explora por Categoría.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="qpdp-card group flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ece0d8] text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#f6efe9] px-3 py-1 text-xs font-black text-[#7a4a00]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black leading-snug tracking-[-0.025em] text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b423d]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#100d0c]/10 pt-3 text-[11px] font-black text-[#5b504a]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trending Google Trends Informational Guides */}
      {featuredInfos.length > 0 && (
        <section
          id="guias"
          className="scroll-mt-24 border-y border-[#100d0c]/12 bg-[#f6efe9] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-black uppercase tracking-wider text-[#0a2a9c]">
                  Tendencias en Google Trends · Técnica, Materiales y Salud
                </span>
                <h2 className="mt-2 text-4xl font-black tracking-[-0.05em] leading-[0.9] text-[#100d0c] sm:text-6xl">
                  Guías de Juego y Mantenimiento.
                </h2>
              </div>
              <Link href="/guias/" className="more self-start sm:self-end">
                Ver índice completo
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="qpdp-card group flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-white p-5"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#ece0d8] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#100d0c]">
                      Guía Técnica
                    </span>
                    <h3 className="mt-3 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4b423d] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#100d0c]/10 pt-3 text-xs font-black text-[#100d0c]">
                    <span className="text-[#5b504a]">{info.readTime}</span>
                    <span className="text-[#c8101a]">Leer →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. E-E-A-T Editorial Trust + Smooth Home FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-[2.25rem] bg-[#100d0c] p-7 sm:p-9 text-[#ece0d8]">
              <span className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                Metodología Rigurosa · E-E-A-T
              </span>
              <h2 className="mt-2 text-3xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-4xl">
                Cómo Evaluamos Palas y Material de Pádel.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#ece0d8]/85">
                En <strong>QuePalaDePadel.com</strong> analizamos especificaciones reales más allá del marketing: peso real en báscula, punto de balance en centímetros, tipo de fibra (vidrio, carbono 3K, 12K, 18K), densidad de goma EVA o polietileno, comportamiento en pista rápida o lenta y riesgo de sobrecarga en codo y hombro.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full bg-[#c8101a] px-5 py-2.5 text-xs font-black text-white hover:bg-[#a90c15] transition-colors"
                >
                  Nuestra Metodología
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-black text-white hover:bg-white/10 transition-colors"
                >
                  Sobre el Propietario
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
              Dudas Clave Resueltas
            </span>
            <h2 className="text-3xl font-black tracking-[-0.04em] leading-[0.95] text-[#100d0c] sm:text-4xl">
              Preguntas Frecuentes Antes de Comprar Pala.
            </h2>
            <div className="mt-4 space-y-3">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-3xl border border-[#100d0c]/12 bg-white p-5 open:border-[#c8101a]/50"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-black text-[#100d0c] list-none">
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ece0d8] text-sm font-black transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#3b332f]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
