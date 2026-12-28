import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description:
    "Índice HTML completo de todas las páginas, recomendador de palas, categorías y artículos actualmente publicados en QuePalaDePadel.com.",
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-5xl space-y-10">
        <div className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#f6efe9] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
            Índice HTML Verificado · {published.length} artículos activos
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-[#100d0c] sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}.
          </h1>
          <p className="mt-3 text-base text-[#3b332f]">
            Acceso directo al recomendador interactivo de palas, páginas de confianza y todas las comparativas y guías de pádel actualmente publicadas por categoría.
          </p>
        </div>

        <div className="rounded-3xl border border-[#100d0c]/12 bg-white p-6">
          <h2 className="text-xl font-black text-[#100d0c]">Páginas Principales y Legales</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3 text-sm font-semibold text-[#29221f]">
            <li><Link href="/" className="hover:text-[#c8101a] hover:underline">Inicio</Link></li>
            <li><Link href="/recomendador/" className="hover:text-[#c8101a] hover:underline">Recomendador de Palas de Pádel</Link></li>
            <li><Link href="/guias/" className="hover:text-[#c8101a] hover:underline">Todas las Guías</Link></li>
            <li><Link href="/sobre-nosotros/" className="hover:text-[#c8101a] hover:underline">Sobre Nosotros y Metodología</Link></li>
            <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c8101a] hover:underline">CARLOS EDEN LINGAN BORJA</Link></li>
            <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c8101a] hover:underline">Aviso de Afiliados de Amazon</Link></li>
            <li><Link href="/politica-de-privacidad/" className="hover:text-[#c8101a] hover:underline">Política de Privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c8101a] hover:underline">Términos y Condiciones</Link></li>
            <li><Link href="/aviso-legal/" className="hover:text-[#c8101a] hover:underline">Aviso Legal y Contacto</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((cluster) => {
            const list = published.filter((a) => a.cluster === cluster.id);
            return (
              <div key={cluster.id} className="rounded-3xl border border-[#100d0c]/12 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#100d0c]/10 pb-3">
                  <h2 className="text-lg font-black text-[#100d0c]">
                    <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                      {cluster.icon} {cluster.name}
                    </Link>
                  </h2>
                  <span className="text-xs font-black text-[#7a4a00]">
                    {list.length} activas
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-[#3b332f]">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link href={`/${art.slug}/`} className="hover:text-[#c8101a] hover:underline">
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
