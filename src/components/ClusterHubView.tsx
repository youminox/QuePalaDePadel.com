import Link from "next/link";
import { ITEMS_PER_HUB_PAGE } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  title,
  subtitle,
  badge,
  articles,
  currentPage,
  basePath,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  basePath: string;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const pageHref = (p: number) => (p <= 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`);

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap">
        <div className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#f6efe9] p-7 sm:p-10">
          {badge && (
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
              {badge}
            </span>
          )}
          <h1 className="mt-4 text-3xl font-black tracking-[-0.05em] leading-[0.95] text-[#100d0c] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#3b332f]">
            {subtitle}
          </p>
          <p className="mt-4 text-xs font-black uppercase tracking-wider text-[#7a4a00]">
            {articles.length} publicaciones activas · Página {safePage} de {totalPages}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="qpdp-card group flex flex-col overflow-hidden rounded-3xl border border-[#100d0c]/12 bg-white"
            >
              {item.requiresImage && item.image && (
                <div className="overflow-hidden border-b border-[#100d0c]/10 bg-[#e0d4ce]">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 text-[11px] font-black uppercase text-[#100d0c]">
                      {item.type === "transactional" && item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Guía Informativa"}
                    </span>
                    <span className="text-xs text-[#5b504a]">{item.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-black leading-snug tracking-[-0.025em] text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b423d] line-clamp-3">
                    {item.metaDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-black text-[#c8101a]">
                  Leer análisis completo →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {safePage > 1 && (
              <Link
                href={pageHref(safePage - 1)}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-xs font-black text-[#100d0c] hover:border-[#c8101a]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={pageHref(p)}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-xs font-black ${
                  p === safePage
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "border border-[#100d0c]/15 bg-white text-[#3b332f] hover:border-[#c8101a]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={pageHref(safePage + 1)}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-xs font-black text-[#100d0c] hover:border-[#c8101a]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
