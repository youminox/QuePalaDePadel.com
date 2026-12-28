import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  if (!meta) return { title: "Categoría no encontrada" };
  return {
    title: `${meta.seoTitle} — Página ${page}`,
    description: meta.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/pagina/${page}/` },
  };
}

export default async function ClusterHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  if (!meta) notFound();
  const num = Number(page);
  const articles = getPublishedArticlesByCluster(meta.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(num) || num < 1 || num > totalPages) notFound();

  return (
    <ClusterHubView
      title={`${meta.name} (Página ${num}).`}
      subtitle={meta.description}
      badge={`${meta.icon} ${meta.badge}`}
      articles={articles}
      currentPage={num}
      basePath={`/categoria/${meta.id}`}
    />
  );
}
