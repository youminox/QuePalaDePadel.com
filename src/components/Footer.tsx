import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#100d0c]/15 bg-[#100d0c] text-[#ece0d8]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-baseline gap-0.5 text-2xl font-black tracking-[-0.05em] text-white">
              QuePalaDePadel<span className="text-[#c8101a]">.com</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#ece0d8]/80">
              Guía independiente en español para jugadores de pádel principiantes, intermedios y profesionales de España y Latinoamérica: recomendador biomecánico de palas, análisis técnicos y comparativas de modelos reales en Amazon.
            </p>
            <p className="mt-3 text-xs font-semibold text-[#ece0d8]/65">
              Amazon España (charlielingan-21) · Amazon USA/Latam (charlielingan-20)
            </p>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
              Palas y Calzado
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#ece0d8]/85">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-white transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
              Equipamiento y Guías
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#ece0d8]/85">
              <li>
                <Link href="/recomendador/" className="font-black text-white hover:text-[#c8101a] transition-colors">
                  🎾 Recomendador Interactivo de Palas
                </Link>
              </li>
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-white transition-colors">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guias/" className="hover:text-white transition-colors">
                  📚 Índice de Guías Publicadas
                </Link>
              </li>
              <li>
                <Link href="/mapa-del-sitio/" className="hover:text-white transition-colors">
                  🧭 Mapa del Sitio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
              Transparencia y Legal
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#ece0d8]/85">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-white transition-colors">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-white transition-colors">
                  Propietario Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-white transition-colors">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-white transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-white transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-white transition-colors">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#ece0d8]/80">
          <p>
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-black text-white underline decoration-[#c8101a] decoration-2 underline-offset-4 hover:text-[#c8101a]"
            >
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · {LEGAL_OWNER.address} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
