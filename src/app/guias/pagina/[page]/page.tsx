import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const num = Number(page);
  return {
    title: `Guías y Comparativas de Pádel — Página ${Number.isFinite(num) ? num : 1}`,
    description: "Listado paginado de comparativas de palas, zapatillas y guías técnicas de pádel.",
    alternates: { canonical: `${SITE_URL}/guias/pagina/${num}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const num = Number(page);
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(num) || num < 1 || num > totalPages) notFound();

  return (
    <ClusterHubView
      title={`Guías y Comparativas de Pádel (Página ${num}).`}
      subtitle="Todas las reseñas y guías técnicas actualmente publicadas en QuePalaDePadel.com."
      badge="Índice General Verificado"
      articles={published}
      currentPage={num}
      basePath="/guias"
    />
  );
}
