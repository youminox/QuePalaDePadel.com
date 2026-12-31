"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonTimestamp,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseRacket {
  id: string;
  name: string;
  brand: string;
  badge: string;
  specLine: string;
  summary: string;
  reviewSlug: string;
  queryES: string;
  queryUS: string;
}

const SHOWCASE_RACKETS: ShowcaseRacket[] = [
  {
    id: "bullpadel-vertex-04",
    name: "Bullpadel Vertex 04",
    brand: "Bullpadel",
    badge: "Potencia Versátil",
    specLine: "Diamante · 365–375 g · Xtend Carbon 12K",
    summary:
      "Chasis Curvaktiv, canal Air Power y rugosidad arenosa TopSpin para remates y víboras con máxima mordida.",
    reviewSlug: "bullpadel-vertex-04-analisis",
    queryES: "Bullpadel Vertex 04 padel",
    queryUS: "Bullpadel Vertex 04 padel racket",
  },
  {
    id: "nox-at10-18k-alum",
    name: "Nox AT10 Luxury Genius 18K Alum",
    brand: "Nox",
    badge: "Polivalente #1",
    specLine: "Lágrima · 360–375 g · Carbono 18K Alum",
    summary:
      "La pala de Agustín Tapia: equilibrio sobresaliente entre agilidad en defensa, estabilidad térmica y pegada.",
    reviewSlug: "nox-at10-luxury-genius-18k-alum-analisis",
    queryES: "Nox AT10 Luxury Genius 18K Alum padel",
    queryUS: "Nox AT10 Luxury Genius 18K Alum padel racket",
  },
  {
    id: "babolat-technical-viper",
    name: "Babolat Technical Viper",
    brand: "Babolat",
    badge: "Remate Explosivo",
    specLine: "Diamante · 365 g · Carbono 12K + X-EVA",
    summary:
      "Tacto seco de respuesta inmediata y empuñadura alargada para jugadores técnicos que definen cada bola aérea.",
    reviewSlug: "babolat-technical-viper-analisis",
    queryES: "Babolat Technical Viper padel",
    queryUS: "Babolat Technical Viper padel racket",
  },
  {
    id: "adidas-metalbone-3-4",
    name: "Adidas Metalbone 3.4",
    brand: "Adidas",
    badge: "Balance Ajustable",
    specLine: "Diamante · 355–370 g · Weight & Balance",
    summary:
      "Sistema de tornillos extraíbles para personalizar peso y balance con goma EVA Soft Performance de gran confort.",
    reviewSlug: "adidas-metalbone-3-4-analisis",
    queryES: "Adidas Metalbone 3.4 padel",
    queryUS: "Adidas Metalbone padel racket",
  },
];

export default function AmazonHomeShowcase({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveItem[]>>({});
  const [isLive, setIsLive] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const publishedSet = new Set(publishedSlugs);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qpdp-region-change", onChange);
    return () => window.removeEventListener("qpdp-region-change", onChange);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setIsLive(false);
      return;
    }
    let cancelled = false;
    fetchAmazonBundle({
      searchQueries: SHOWCASE_RACKETS.map((r) => r.queryES),
    }).then((res) => {
      if (cancelled) return;
      if (res.live) {
        setLiveMap(res.searches);
        setIsLive(true);
      } else {
        setIsLive(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [region]);

  let fetchedAtDisplay: string | null = null;
  if (region === "ES" && isLive) {
    for (const r of SHOWCASE_RACKETS) {
      const hit = liveMap[r.queryES]?.[0];
      if (hit?.price_display && hit?.fetched_at) {
        fetchedAtDisplay = formatAmazonTimestamp(hit.fetched_at);
        break;
      }
    }
  }

  return (
    <section
      id="vitrina-amazon"
      className="scroll-mt-24 border-b border-[#100d0c]/12 bg-white py-16 sm:py-20"
    >
      <div className="wrap">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
              Palas Estrella en Amazon ·{" "}
              {region === "ES" ? "Amazon España" : "Amazon USA / Latam"}
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] leading-[0.94] text-[#100d0c] sm:text-5xl">
              Top 4 Palas de Referencia.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4b423d]">
              Cuatro moldes líderes de Bullpadel, Nox, Babolat y Adidas contrastados por peso, carbono y comportamiento en pista.
            </p>
          </div>
          {fetchedAtDisplay && (
            <span className="text-xs font-semibold text-emerald-800">
              ● Amazon.es actualizado: {fetchedAtDisplay}
            </span>
          )}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SHOWCASE_RACKETS.map((item) => {
            const hits = region === "ES" && isLive ? liveMap[item.queryES] || [] : [];
            const liveItem = hits[0] || null;
            const alternatives = hits.slice(1).filter((h) => h.in_stock);
            const imgUrl =
              region === "ES" && isLive && !brokenImages[item.id]
                ? liveItem?.image_large_url || liveItem?.image_medium_url || null
                : null;
            const showLivePrice = Boolean(
              region === "ES" && isLive && liveItem?.price_display
            );
            const hasReview = publishedSet.has(item.reviewSlug);

            return (
              <article
                key={item.id}
                className="qpdp-card flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-[#f6efe9]/55 p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#ece0d8]">
                      {item.brand}
                    </span>
                    <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#100d0c]">
                      {item.badge}
                    </span>
                  </div>

                  {imgUrl && (
                    <a
                      href={liveItem?.detail_page_url || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-4 flex h-44 w-full items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3"
                    >
                      <img
                        src={imgUrl}
                        alt={item.name}
                        loading="lazy"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain"
                      />
                    </a>
                  )}

                  <h3 className="mt-4 text-xl font-black leading-tight tracking-[-0.025em] text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-black text-[#7a4a00]">
                    {item.specLine}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#3b332f]">
                    {item.summary}
                  </p>

                  {showLivePrice && (
                    <div className="mt-3 rounded-2xl border border-[#100d0c]/10 bg-white p-3">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-xl font-black text-[#100d0c]">
                          {liveItem!.price_display}
                        </span>
                        {liveItem!.list_price_display &&
                          liveItem!.list_price_display !== liveItem!.price_display && (
                            <span className="text-xs text-[#5b504a] line-through">
                              {liveItem!.list_price_display}
                            </span>
                          )}
                        {typeof liveItem!.savings_percentage === "number" &&
                          liveItem!.savings_percentage > 0 && (
                            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-black text-white">
                              -{liveItem!.savings_percentage}%
                            </span>
                          )}
                      </div>
                      {liveItem!.in_stock && (
                        <p className="mt-1 text-[11px] font-black text-emerald-800">
                          ✓ En stock en Amazon.es
                        </p>
                      )}
                    </div>
                  )}

                  {region === "ES" && isLive && liveItem?.is_out_of_stock && (
                    <div className="mt-3 rounded-2xl border border-amber-500/40 bg-amber-50 p-2.5 text-[11px] text-amber-950">
                      <p className="font-black text-amber-900">
                        ⚠ Temporalmente sin stock
                      </p>
                      {alternatives[0] && (
                        <a
                          href={alternatives[0].detail_page_url || "#"}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 block font-semibold underline hover:text-[#c8101a]"
                        >
                          Ver alternativa en stock
                          {alternatives[0].price_display
                            ? ` (${alternatives[0].price_display})`
                            : ""}
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={liveItem?.asin}
                    liveHref={
                      region === "ES" && isLive ? liveItem?.detail_page_url : null
                    }
                    compact
                    className="w-full"
                    label={
                      showLivePrice
                        ? "Ver oferta en Amazon.es"
                        : undefined
                    }
                  />
                  {hasReview && (
                    <Link
                      href={`/${item.reviewSlug}/`}
                      className="block text-center text-xs font-black text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
                    >
                      Leer análisis técnico →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {fetchedAtDisplay && (
          <p className="mt-4 text-xs text-[#5b504a]">
            Precios y disponibilidad de Amazon.es consultados el{" "}
            {fetchedAtDisplay}. Los precios y la disponibilidad están sujetos a
            cambios.
          </p>
        )}
      </div>
    </section>
  );
}
