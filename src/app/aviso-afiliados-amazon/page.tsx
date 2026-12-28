import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description:
    "Divulgación oficial sobre la participación de QuePalaDePadel.com en el Programa de Afiliados de Amazon España y Amazon Estados Unidos/Latinoamérica.",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-10 space-y-5">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
            Aviso de Afiliados de Amazon.
          </h1>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (domiciliado en {LEGAL_OWNER.address}, correo electrónico{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black underline">
              {LEGAL_OWNER.email}
            </a>
            ), participa en el Programa de Afiliados de Amazon EU y Amazon Services LLC, un programa de publicidad para afiliados diseñado para ofrecer a sitios web un modo de obtener comisiones por publicidad publicitando e incluyendo enlaces hacia <strong>Amazon.es</strong> (ID de rastreo <code>charlielingan-21</code>) y <strong>Amazon.com</strong> (ID de rastreo <code>charlielingan-20</code>).
          </p>
          <p className="rounded-2xl border-l-4 border-[#c8101a] bg-[#f6efe9] p-4 text-base font-black text-[#100d0c]">
            En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </p>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Los precios, disponibilidad, ofertas y condiciones de envío que aparecen en Amazon pueden variar en cualquier momento sin previo aviso. El precio final aplicable será siempre el mostrado en la plataforma oficial de Amazon en el momento de completar el pedido. Comprar a través de nuestros enlaces nunca supone ningún coste adicional para el lector y nos permite mantener independientes nuestras comparativas y el recomendador interactivo de palas.
          </p>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Amazon y el logotipo de Amazon son marcas comerciales registradas de Amazon.com, Inc. o de sociedades de su grupo.
          </p>
        </div>
      </div>
    </section>
  );
}
