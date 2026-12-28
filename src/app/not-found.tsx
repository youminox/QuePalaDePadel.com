import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="wrap max-w-2xl text-center space-y-6">
        <span className="inline-flex rounded-full bg-[#100d0c] px-4 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
          Error 404
        </span>
        <h1 className="font-display text-4xl font-black tracking-tight text-[#100d0c] sm:text-6xl">
          Esta bola se fue al cristal.
        </h1>
        <p className="text-base text-[#3b332f]">
          La página que buscas no existe o fue movida. Puedes usar nuestro recomendador interactivo de palas o explorar las comparativas publicadas.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link href="/" className="btn">
            Volver al inicio
          </Link>
          <Link href="/recomendador/" className="more">
            Abrir recomendador de palas
          </Link>
        </div>
      </div>
    </section>
  );
}
