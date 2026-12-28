import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario legal, fundador y responsable editorial de QuePalaDePadel.com, nuestra misión y contacto directo.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#f6efe9] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] leading-[0.95] text-[#100d0c] sm:text-5xl">
              {LEGAL_OWNER.name}.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3b332f]">
              Fundador, propietario legal y responsable editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita con total claridad y transparencia la titularidad del sitio, cumpliendo las directrices E-E-A-T de Google, los requisitos de revisión de Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-9 space-y-5">
            <h2 className="text-2xl font-black tracking-[-0.035em] text-[#100d0c] sm:text-3xl">
              Por qué Charlie Lingan creó {SITE_DOMAIN}.
            </h2>
            <p className="text-[17px] leading-relaxed text-[#29221f]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido profesionalmente como <strong>Charlie Lingan</strong>) y creé <strong>{SITE_DOMAIN}</strong> con un objetivo honesto y muy concreto: ayudar a jugadores de pádel de España y Latinoamérica —desde quien compra su primera pala hasta competidores habituales— a tomar decisiones informadas sin caer en el marketing vacío ni lesionarse el codo por elegir un molde, un peso o una dureza equivocada.
            </p>
            <p className="text-[17px] leading-relaxed text-[#29221f]">
              Al buscar palas, zapatillas, pelotas o accesorios en Amazon suele resultar difícil interpretar qué cambia realmente entre un carbono 3K, 12K o 18K, cuándo conviene una goma EVA Soft frente a una goma firme o polietileno, y qué modelos de marcas como Bullpadel, Nox, Adidas, Head, Babolat, Wilson, Siux o Asics se adaptan mejor a tu presupuesto y estilo de juego. Por eso construimos nuestro recomendador interactivo de 6 variables junto con guías técnicas claras y comparativas transparentes.
            </p>
            <p className="text-[17px] leading-relaxed text-[#29221f]">
              Si deseas conocer más sobre mis proyectos editoriales, experiencia digital y trabajo profesional, puedes visitar mi web oficial{" "}
              <a
                href="https://charlielingan.com"
                className="font-black text-[#c8101a] underline decoration-[#c8101a]/60 underline-offset-4 hover:text-[#100d0c]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-9 space-y-5">
            <h2 className="text-2xl font-black tracking-[-0.035em] text-[#100d0c]">
              Trayectoria y Respaldo Empresarial.
            </h2>
            <p className="text-[17px] leading-relaxed text-[#29221f]">
              Además de desarrollar guías de compra y herramientas digitales en español, respaldo mi labor editorial con experiencia real en emprendimiento, comercio electrónico y operaciones comerciales a través de proyectos propios:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#100d0c]/12 bg-[#f6efe9] p-5">
                <p className="text-lg font-black text-[#100d0c]">You Minox</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4b423d]">
                  Proyecto especializado en comercio electrónico, desarrollo de marca y atención directa al cliente.
                </p>
              </div>
              <div className="rounded-3xl border border-[#100d0c]/12 bg-[#f6efe9] p-5">
                <p className="text-lg font-black text-[#100d0c]">Venzzio</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4b423d]">
                  Iniciativa comercial centrada en experiencia de compra digital, curación de catálogo y crecimiento orgánico.
                </p>
              </div>
              <div className="rounded-3xl border border-[#100d0c]/12 bg-[#f6efe9] p-5">
                <p className="text-lg font-black text-[#100d0c]">Proflimsa</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4b423d]">
                  Respaldo empresarial enfocado en estándares operativos, suministro confiable y calidad de servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#100d0c] p-7 sm:p-9 text-[#ece0d8] space-y-4">
            <h2 className="text-2xl font-black text-white">
              Contacto Directo y Responsabilidad Editorial.
            </h2>
            <p className="text-sm leading-relaxed text-[#ece0d8]/85">
              Si tienes alguna consulta sobre qué pala elegir, deseas proponer una mejora en el recomendador, detectar una corrección técnica en alguna ficha o tratar asuntos legales o comerciales sobre <strong>{SITE_DOMAIN}</strong>, puedes escribirme directamente a:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#c8101a] px-6 py-3 text-sm font-black text-white hover:bg-[#a90c15] transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-black text-white hover:bg-white/10 transition-colors"
              >
                Ver Metodología Editorial
              </Link>
              <Link
                href="/aviso-afiliados-amazon/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-black text-white hover:bg-white/10 transition-colors"
              >
                Aviso de Afiliados Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
