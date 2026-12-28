import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos, medimos y comparamos palas de pádel, zapatillas, pelotas y accesorios en QuePalaDePadel.com con criterio técnico independiente.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#f6efe9] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
            Metodología Editorial Independiente
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-[#100d0c] sm:text-5xl">
            Cómo Evaluamos Palas y Material en {SITE_DOMAIN}.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#3b332f]">
            <strong>{SITE_DOMAIN}</strong> es una guía editorial independiente en español, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), creada para jugadores principiantes, intermedios y avanzados de España y Latinoamérica.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-9 space-y-5">
          <h2 className="text-2xl font-black text-[#100d0c]">1. Criterios Técnicos de Evaluación</h2>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Ninguna marca paga por aparecer en nuestros rankings ni por alterar un veredicto. Evaluamos cada pala, zapatilla, pelota o accesorio disponible en Amazon contrastando cinco pilares objetivos:
          </p>
          <ul className="space-y-2.5 text-base text-[#29221f]">
            <li><strong>• Peso real y balance en pista:</strong> distinguimos entre el peso en seco de fábrica y el peso real con overgrip y protector instalados (que suele añadir 15–20 g y desplazar el balance).</li>
            <li><strong>• Construcción y materiales:</strong> analizamos la interacción real entre fibra de vidrio, carbono 3K/12K/18K y núcleos EVA Soft, MultiEVA, EVA Hard o polietileno en frío y calor.</li>
            <li><strong>• Salud articular y absorción de vibraciones:</strong> señalamos honestamente qué palas rígidas exigen buena técnica y cuáles protegen frente a la epicondilitis y sobrecargas de hombro.</li>
            <li><strong>• Relación calidad-precio real:</strong> comparamos lanzamientos actuales con modelos de temporadas recientes que ofrecen rendimiento profesional a precio de gama media en Amazon España y USA/Latam.</li>
            <li><strong>• Disponibilidad y transparencia comercial:</strong> enlazamos exclusivamente a productos y marcas reales verificables mediante enlaces de afiliado claramente identificados.</li>
          </ul>

          <h2 className="pt-4 text-2xl font-black text-[#100d0c]">2. Correcciones y Contacto</h2>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Actualizamos periódicamente nuestras comparativas ante cambios de catálogo o nuevos modelos. Si detectas cualquier dato técnico desactualizado o deseas consultarnos directamente, escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
