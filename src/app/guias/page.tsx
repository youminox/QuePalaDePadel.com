import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Todas las Guías y Comparativas de Palas y Material de Pádel",
  description:
    "Explora todas las comparativas activas de QuePalaDePadel.com: palas Bullpadel, Nox, Adidas, Head, Babolat, Wilson, zapatillas Asics, pelotas, paleteros y guías técnicas.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasIndexPage() {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Guías y Comparativas de Pádel."
      subtitle="Todas las reseñas de palas, zapatillas, pelotas, paleteros y guías técnicas de golpes, táctica y prevención de lesiones actualmente publicadas."
      badge="Índice General Verificado"
      articles={published}
      currentPage={1}
      basePath="/guias"
    />
  );
}
