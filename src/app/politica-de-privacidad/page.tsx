import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, uso de cookies, Google AdSense, Amazon Afiliados y chat online de QuePalaDePadel.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl">
        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-10 space-y-5">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
            Política de Privacidad.
          </h1>
          <p className="text-sm text-[#5b504a]">Última actualización: 27 de diciembre de 2026</p>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">1. Datos recopilados y finalidad</h2>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Navegar por {SITE_DOMAIN} y utilizar el Recomendador Interactivo de Palas no requiere registro ni envío de datos personales identificables. Las preferencias de tienda (Amazon España o Amazon USA/Latam) se guardan localmente en el navegador del usuario (<code>localStorage</code>). Si utilizas voluntariamente nuestro chat de asistencia online, almacenamos únicamente el identificador anónimo de sesión y los mensajes de la consulta para responder dudas técnicas y mejorar la calidad editorial del sitio.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">2. Publicidad (Google AdSense) y Afiliación (Amazon)</h2>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Este sitio utiliza Google AdSense para mostrar anuncios relevantes y participa en el Programa de Afiliados de Amazon (Amazon.es y Amazon.com). Google y sus socios pueden utilizar cookies para publicar anuncios basados en visitas anteriores del usuario a este u otros sitios web. Puedes gestionar o inhabilitar la publicidad personalizada desde la Configuración de Anuncios de Google.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">3. Derechos del usuario</h2>
          <p className="text-[17px] leading-relaxed text-[#29221f]">
            Puedes solicitar el acceso, rectificación o eliminación de cualquier consulta enviada voluntariamente por correo o chat escribiendo a{" "}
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
