import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description:
    "Condiciones de uso, propiedad intelectual y limitación de responsabilidad de QuePalaDePadel.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl">
        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-10 space-y-5">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
            Términos y Condiciones de Uso.
          </h1>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            El acceso y uso de <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (domiciliado en {LEGAL_OWNER.address}, correo{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black underline">
              {LEGAL_OWNER.email}
            </a>
            ), implica la aceptación de las presentes condiciones.
          </p>
          <h2 className="text-xl font-black text-[#100d0c]">1. Naturaleza informativa y deportiva</h2>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Todas las guías, fichas técnicas, recomendaciones del recomendador interactivo y artículos sobre lesiones deportivas (como epicondilitis, tendinitis de hombro o fascitis plantar) tienen carácter exclusivamente informativo y divulgativo. En caso de dolor persistente o lesión física, consulta siempre a un médico deportivo o fisioterapeuta colegiado.
          </p>
          <h2 className="text-xl font-black text-[#100d0c]">2. Enlaces externos y transacciones</h2>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            {SITE_DOMAIN} no vende directamente productos ni gestiona pagos, envíos o devoluciones. Las compras efectuadas a través de los enlaces hacia Amazon.es o Amazon.com se rigen exclusivamente por las condiciones, garantías y políticas de devolución de Amazon y sus vendedores.
          </p>
          <h2 className="text-xl font-black text-[#100d0c]">3. Propiedad intelectual</h2>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Los textos, estructura editorial, código fuente y diseño de {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas de equipamiento citadas (Bullpadel, Nox, Adidas, Head, Babolat, Wilson, Asics, Siux, StarVie, Royal Padel, entre otras) pertenecen a sus respectivos propietarios y se mencionan con fines informativos y comparativos.
          </p>
        </div>
      </div>
    </section>
  );
}
