import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData } from "@/lib/types";

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(article.type === "transactional" && article.requiresImage && article.image);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa técnica" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas reales"
            : "Modelos recomendados en Amazon"
          : "Equipamiento de pádel recomendado",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-16">
        {/* Dual Editorial Header: With Real WebP Photo (20 TX) vs Clean Typographic Header (Rest) */}
        <header className="border-b border-[#100d0c]/12 bg-[#f6efe9] pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="wrap">
            <nav
              aria-label="Migas de pan"
              className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5b504a]"
            >
              <Link href="/" className="hover:text-[#c8101a]">
                Inicio
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#100d0c] line-clamp-1">{article.title}</span>
            </nav>

            <div className={`mt-6 grid gap-8 ${showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
              <div className={showImage ? "lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full bg-[#100d0c] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#ece0d8]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  {article.type === "transactional" && article.transactionalSubtype ? (
                    <span className="rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black text-white">
                      {SUBTYPE_LABELS[article.transactionalSubtype]}
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#0a2a9c] px-3 py-1 text-[11px] font-black text-white">
                      Guía Técnica de Pádel
                    </span>
                  )}
                  <span className="text-xs font-semibold text-[#5b504a]">
                    {article.readTime} · {article.releaseAt}
                  </span>
                  {!isPublished && (
                    <span className="rounded-full bg-amber-900 px-2.5 py-0.5 text-[10px] font-black text-amber-100">
                      Programado ({article.releaseAt})
                    </span>
                  )}
                </div>

                <h1 className="mt-4 text-3xl font-black leading-[0.96] tracking-[-0.045em] text-[#100d0c] sm:text-5xl">
                  {article.title}
                </h1>

                <p className="mt-4 text-base leading-relaxed text-[#3b332f]">
                  {article.metaDescription}
                </p>

                {article.padelSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.padelSpecBadge.typicalWeight && (
                      <span className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-xs font-black text-[#100d0c]">
                        Peso ref.: {article.padelSpecBadge.typicalWeight}
                      </span>
                    )}
                    {article.padelSpecBadge.idealShapeOrBalance && (
                      <span className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-xs font-black text-[#100d0c]">
                        Molde/Balance: {article.padelSpecBadge.idealShapeOrBalance}
                      </span>
                    )}
                    {article.padelSpecBadge.recommendedLevel && (
                      <span className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-xs font-black text-[#100d0c]">
                        Nivel: {article.padelSpecBadge.recommendedLevel}
                      </span>
                    )}
                    {article.padelSpecBadge.armSafetyTip && (
                      <span className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-xs font-black text-[#0a2a9c]">
                        Brazo: {article.padelSpecBadge.armSafetyTip}
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-5 rounded-2xl border border-[#100d0c]/10 bg-white/80 px-4 py-2.5 text-xs leading-relaxed text-[#4b423d]">
                  <strong>Transparencia editorial:</strong> Como Afiliado de Amazon, QuePalaDePadel.com puede percibir una comisión por compras cualificadas realizadas a través de los enlaces verificados hacia Amazon España y Amazon USA/Latam, sin coste adicional para ti.{" "}
                  <Link href="/aviso-afiliados-amazon/" className="font-black text-[#100d0c] underline">
                    Ver aviso
                  </Link>
                  .
                </p>
              </div>

              {showImage && article.image && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Body + Sticky Sidebar */}
        <div className="wrap mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section className="rounded-[2rem] border-2 border-[#100d0c] bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c8101a] text-xs font-black text-white">
                  🎾
                </span>
                <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                  {article.type === "transactional"
                    ? "Veredicto Rápido y Puntos Clave"
                    : "Respuesta Directa Verificada"}
                </p>
              </div>
              <p className="mt-3 text-[17px] font-semibold leading-relaxed text-[#100d0c]">
                {article.directAnswer}
              </p>
              {article.padelSpecBadge?.keyAlert && (
                <div className="mt-4 rounded-2xl bg-[#f6efe9] px-4 py-3 text-xs font-semibold text-[#3b332f]">
                  <strong className="text-[#c8101a]">Clave en pista:</strong>{" "}
                  {article.padelSpecBadge.keyAlert}
                </div>
              )}
            </section>

            {tocItems.length > 0 && (
              <details className="rounded-3xl border border-[#100d0c]/12 bg-white p-5 lg:hidden">
                <summary className="cursor-pointer text-sm font-black text-[#100d0c]">
                  Índice de contenidos ({tocItems.length} secciones)
                </summary>
                <ol className="mt-3 space-y-2 text-xs font-semibold text-[#4b423d]">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-[#c8101a] hover:underline">
                        {idx + 1}. {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
              <section id="tabla-comparativa" className="scroll-mt-24">
                <h2 className="text-2xl font-black tracking-[-0.035em] text-[#100d0c] sm:text-3xl">
                  {article.comparisonTable.caption || "Tabla Comparativa de Especificaciones"}
                </h2>
                <div className="mt-4 qpdp-table-wrap">
                  <table className="qpdp-table">
                    <thead>
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={cIdx === 0 ? "font-black text-[#100d0c]" : ""}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
                <h2 className="text-2xl font-black tracking-[-0.035em] text-[#100d0c] sm:text-3xl">
                  {article.type === "transactional"
                    ? article.transactionalSubtype === "single-product"
                      ? "Análisis Detallado del Modelo y Alternativas en Amazon"
                      : "Modelos Analizados y Recomendados en Amazon"
                    : "Equipamiento de Pádel Recomendado en Amazon"}
                </h2>
                <div className="space-y-5">
                  {article.products.map((prod, idx) => (
                    <AmazonProductCard key={prod.name} product={prod} index={idx} />
                  ))}
                </div>
              </section>
            )}

            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  {sec.level === 3 ? (
                    <h3 className="text-xl font-black tracking-[-0.03em] text-[#100d0c] sm:text-2xl">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="text-2xl font-black tracking-[-0.035em] text-[#100d0c] sm:text-3xl">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx} className="text-[17px] leading-relaxed text-[#29221f]">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-3xl border border-[#100d0c]/12 bg-white p-5 text-[15px] text-[#29221f]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#c8101a] text-[10px] font-black text-white">
                            ✓
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-3xl border-l-4 border-[#c8101a] bg-[#f6efe9] p-5">
                      <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#29221f]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (
                    <div className="qpdp-table-wrap">
                      <table className="qpdp-table">
                        <thead>
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cIdx === 0 ? "font-black text-[#100d0c]" : ""}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}

            {article.buyersGuide && article.buyersGuide.paragraphs?.length > 0 && (
              <section
                id="guia-de-compra"
                className="scroll-mt-24 rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 sm:p-8 space-y-4"
              >
                <span className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                  Criterios Técnicos de Compra
                </span>
                <h2 className="text-2xl font-black tracking-[-0.035em] text-[#100d0c] sm:text-3xl">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[17px] leading-relaxed text-[#29221f]">
                    {p}
                  </p>
                ))}
              </section>
            )}

            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl font-black tracking-[-0.035em] text-[#100d0c] sm:text-3xl">
                  Preguntas Frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-3xl border border-[#100d0c]/12 bg-white p-5 open:border-[#c8101a]/50"
                    >
                      <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-black text-[#100d0c] list-none">
                        <span>{faq.question}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ece0d8] text-sm font-black transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#3b332f]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-[2rem] border border-[#100d0c]/12 bg-[#f6efe9] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                    Revisión Editorial Independiente · {SITE_NAME}
                  </p>
                  <p className="mt-1 text-lg font-black text-[#100d0c]">
                    Equipo Especializado dirigido por {LEGAL_OWNER.name}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3b332f]">
                    Contrastamos peso real en báscula, punto de balance en centímetros, densidad de goma EVA o polietileno, fibra de carbono (3K/12K/18K) y absorción de vibraciones en palas y calzado de Bullpadel, Nox, Adidas, Head, Babolat, Wilson y Asics antes de recomendar cada modelo.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/sobre-nosotros/"
                    className="rounded-full bg-[#100d0c] px-4 py-2 text-xs font-black text-[#ece0d8]"
                  >
                    Metodología Editorial
                  </Link>
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-xs font-black text-[#100d0c]"
                  >
                    Ver Propietario
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {tocItems.length > 0 && (
                <div className="hidden rounded-3xl border border-[#100d0c]/12 bg-white p-5 lg:block">
                  <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                    En esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-xs font-semibold text-[#4b423d]">
                    {tocItems.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-2 py-1 hover:bg-[#f6efe9] hover:text-[#c8101a] transition-colors"
                        >
                          {idx + 1}. {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="rounded-3xl bg-[#100d0c] p-6 text-[#ece0d8]">
                <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                  ¿Dudas con tu pala ideal?
                </p>
                <p className="mt-1.5 text-xl font-black text-white">
                  Usa el Recomendador Interactivo
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#ece0d8]/80">
                  Filtra por tu nivel, estilo, peso, cuidado de epicondilitis, forma, balance y presupuesto en 15 segundos.
                </p>
                <Link
                  href="/recomendador/"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#c8101a] px-5 py-2.5 text-xs font-black text-white hover:bg-[#a90c15] transition-colors"
                >
                  <span>Encontrar mi pala →</span>
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#100d0c]/12 bg-white p-5">
                  <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                    Guías y Comparativas Relacionadas
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((rel) => (
                      <li key={rel.slug} className="border-b border-[#100d0c]/10 pb-3 last:border-none last:pb-0">
                        <Link href={`/${rel.slug}/`} className="group block">
                          <span className="text-[10px] font-black uppercase text-[#7a4a00]">
                            {rel.type === "transactional" && rel.transactionalSubtype
                              ? SUBTYPE_LABELS[rel.transactionalSubtype]
                              : "Guía Informativa"}
                          </span>
                          <p className="mt-0.5 text-sm font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                            {rel.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
