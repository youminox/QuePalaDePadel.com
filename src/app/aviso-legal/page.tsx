import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del titular legal de QuePalaDePadel.com y canales oficiales de contacto editorial.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl">
        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-10 space-y-5">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
            Aviso Legal y Contacto.
          </h1>
          <ul className="space-y-2.5 rounded-3xl bg-[#f6efe9] p-6 text-base text-[#100d0c]">
            <li><strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
            <li>
              <strong>Propietario legal y responsable editorial:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
            <li>
              <strong>Correo electrónico oficial:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black text-[#c8101a] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Para consultas sobre contenido editorial, derechos de propiedad intelectual, privacidad, colaboraciones o incidencias técnicas en {SITE_DOMAIN}, puedes escribir directamente al correo indicado arriba. Respondemos habitualmente en un plazo máximo de 48 horas laborables.
          </p>
        </div>
      </div>
    </section>
  );
}
