import type { Metadata } from "next";
import PadelRacketRecommender from "@/components/PadelRacketRecommender";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Recomendador Interactivo de Palas de Pádel — ${SITE_DOMAIN}`,
  description:
    "Encuentra tu pala de pádel exacta según nivel de experiencia, estilo de juego, peso, epicondilitis, forma, balance y presupuesto entre modelos reales de Amazon.",
  alternates: { canonical: `${SITE_URL}/recomendador/` },
};

export default function RecomendadorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <div className="py-4">
      <PadelRacketRecommender publishedSlugs={publishedSlugs} />
    </div>
  );
}
